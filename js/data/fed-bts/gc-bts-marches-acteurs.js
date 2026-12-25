/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-marches-acteurs.js
   Génie climatique : marchés, pièces du dossier et acteurs
   Seuils et garanties vérifiés en décembre 2026
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-marches-acteurs',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: "Marchés de travaux et acteurs",
  subtitle: "Qui fait quoi, avec quelles pièces et dans quel ordre",
  keywords: ["Maître d'ouvrage", "Maître d'œuvre", 'DCE', 'CCTP', 'CCAP', 'DPGF', "Appel d'offres", 'Réception'],

  cours: {
    intro: "Une commune veut rénover la chaufferie de son école. Une entreprise de génie climatique télécharge le dossier : une dizaine de fichiers, des centaines de pages, une date limite.<br/><br/>Avant de chiffrer, le technicien doit savoir qui commande, qui contrôle, et dans quel document chercher chaque information.",
    principe: "<strong>Trois rôles principaux.</strong> Le maître d'ouvrage a besoin de l'ouvrage, le commande et le paie. Le maître d'œuvre conçoit le projet, puis vérifie que les travaux lui sont conformes. Les entreprises réalisent les travaux.<br/><br/>Le maître d'œuvre et l'entreprise n'ont pas de contrat entre eux : chacun a le sien avec le maître d'ouvrage.<br/><br/>D'autres acteurs complètent l'équipe : le bureau d'études techniques, souvent membre de la maîtrise d'œuvre, le contrôleur technique, qui donne un avis sur la solidité et la sécurité, et le coordonnateur SPS, chargé de la sécurité et de la protection de la santé dès que plusieurs entreprises interviennent.<br/><br/><strong>Une opération suit des phases.</strong><table><tr><th>Phase</th><th>Ce qui s'y passe</th></tr><tr><td>Programme</td><td>Le maître d'ouvrage décrit ses besoins, son budget et ses délais.</td></tr><tr><td>Conception</td><td>Le maître d'œuvre réalise l'esquisse (ESQ), l'avant-projet sommaire (APS), l'avant-projet définitif (APD), puis le projet (PRO).</td></tr><tr><td>Consultation</td><td>Les entreprises reçoivent le dossier et remettent leur offre. Le maître d'œuvre aide à choisir (ACT).</td></tr><tr><td>Exécution</td><td>L'entreprise établit ses plans d'exécution, visés par le maître d'œuvre (VISA), puis réalise les travaux. Le maître d'œuvre dirige l'exécution (DET).</td></tr><tr><td>Réception</td><td>Le maître d'ouvrage accepte l'ouvrage, avec ou sans réserves. Le maître d'œuvre l'assiste (AOR). Les garanties commencent.</td></tr></table><strong>Marché privé ou marché public.</strong> Un client privé choisit librement son entreprise et négocie son contrat. Un acheteur public respecte le Code de la commande publique : liberté d'accès, égalité de traitement des candidats, transparence. Plus le montant est élevé, plus la procédure est encadrée.<table><tr><th>Travaux, montant estimé hors taxes</th><th>Procédure</th></tr><tr><td>Moins de 100 000 €, puis moins de 140 000 € à partir du 1er janvier 2027</td><td>Achat possible sans publicité ni mise en concurrence préalables</td></tr><tr><td>Au-dessus, jusqu'à 5 404 000 €</td><td>Procédure adaptée : l'acheteur fixe les règles et les publie</td></tr><tr><td>À partir de 5 404 000 €, seuil de 2026 et 2027</td><td>Procédure formalisée, comme l'appel d'offres</td></tr></table>Ces seuils sont révisés régulièrement : il faut toujours vérifier la valeur en vigueur.<br/><br/><strong>Prix forfaitaire ou prix unitaires.</strong> Avec un prix global et forfaitaire, l'entreprise s'engage sur un montant total, détaillé dans la DPGF. Avec des prix unitaires, listés dans le BPU, elle est payée selon les quantités réellement exécutées.",
    diagram: {
      title: "Les acteurs et leurs liens",
      svg: `
        <svg viewBox="0 0 360 318" role="img" aria-labelledby="ma-t ma-d">
          <title id="ma-t">Liens entre les acteurs d'une opération de travaux</title>
          <desc id="ma-d">Le maître d'ouvrage a un contrat avec le maître d'œuvre, avec l'entreprise, et avec le contrôleur technique et le coordonnateur SPS. L'entreprise a un contrat avec son sous-traitant. Le maître d'œuvre suit les travaux de l'entreprise sans contrat avec elle.</desc>
          <rect class="trait" x="10" y="10" width="138" height="46"/>
          <text class="accent" x="79" y="30" text-anchor="middle" font-size="13">Maître d'ouvrage</text>
          <text class="texte" x="79" y="47" text-anchor="middle" font-size="13">commande et paie</text>
          <rect class="trait-doux" x="200" y="10" width="150" height="46"/>
          <text class="texte" x="275" y="30" text-anchor="middle" font-size="13">Contrôleur technique,</text>
          <text class="texte" x="275" y="47" text-anchor="middle" font-size="13">coordonnateur SPS</text>
          <path class="trait" d="M148 33H200M62 56V130M130 56L250 130"/>
          <rect class="trait" x="10" y="130" width="120" height="46"/>
          <text class="accent" x="70" y="150" text-anchor="middle" font-size="13">Maître d'œuvre</text>
          <text class="texte" x="70" y="167" text-anchor="middle" font-size="13">conçoit et vérifie</text>
          <rect class="trait" x="230" y="130" width="120" height="46"/>
          <text class="accent" x="290" y="150" text-anchor="middle" font-size="13">Entreprise</text>
          <text class="texte" x="290" y="167" text-anchor="middle" font-size="13">réalise</text>
          <path class="pointille" d="M130 153H222"/>
          <path class="trait-doux" d="M221 148.500L229 153L221 157.500"/>
          <text class="texte-doux" x="180" y="194" text-anchor="middle" font-size="13">suit les travaux</text>
          <path class="trait" d="M290 176V222"/>
          <rect class="trait-doux" x="230" y="222" width="120" height="34"/>
          <text class="texte" x="290" y="244" text-anchor="middle" font-size="13">Sous-traitant</text>
          <path class="trait" d="M12 282H46"/>
          <text class="texte-doux" x="56" y="287" font-size="13">contrat</text>
          <path class="pointille" d="M12 304H46"/>
          <text class="texte-doux" x="56" y="309" font-size="13">suivi, sans contrat entre les deux</text>
        </svg>`,
      caption: "Le maître d'ouvrage signe un contrat avec chaque intervenant principal. L'entreprise reste responsable de son sous-traitant."
    },
    definitions: [
      { term: "Maître d'ouvrage", def: "Personne ou organisme pour qui l'ouvrage est construit. Il définit le besoin, finance l'opération, signe les marchés et prononce la réception." },
      { term: "Maître d'œuvre", def: "Architecte, bureau d'études ou groupement des deux. Il conçoit le projet, rédige les pièces techniques, vise les plans d'exécution et contrôle la conformité des travaux." },
      { term: "DCE", def: "Dossier de consultation des entreprises. Il réunit les pièces remises aux candidats : règlement de la consultation (RC), acte d'engagement (AE), CCAP, CCTP, plans et pièces de prix." },
      { term: "CCTP", def: "Cahier des clauses techniques particulières. Il décrit les ouvrages à réaliser, les matériels, les performances, les essais et les limites entre les lots." },
      { term: "CCAP", def: "Cahier des clauses administratives particulières. Il fixe les délais, les pénalités, les conditions de paiement, la retenue de garantie et l'ordre de priorité entre les pièces." },
      { term: "DPGF", def: "Décomposition du prix global et forfaitaire. Ce tableau détaille, poste par poste, le montant total sur lequel l'entreprise s'engage." },
      { term: "BPU et DQE", def: "Bordereau des prix unitaires, et détail quantitatif estimatif. Le premier fixe le prix de chaque unité d'ouvrage. Le second lui applique des quantités estimées pour comparer les offres." }
    ],
    formulas: [
      { tex: 'M_{\\text{HT}} = Q_1\\, p_1 + Q_2\\, p_2 + \\dots', legende: "Marché à prix unitaires<br/>$M_{\\text{HT}}$ : montant à payer hors taxes (€)<br/>$Q_1$, $Q_2$ : quantités réellement exécutées<br/>$p_1$, $p_2$ : prix unitaires du bordereau (€)" },
      { tex: 'N_{\\text{prix}} = N_{\\text{max}} \\times \\dfrac{P_{\\text{min}}}{P}', legende: "Méthode courante pour noter le prix ; le règlement de la consultation indique celle du marché<br/>$N_{\\text{prix}}$ : note de prix de l'offre<br/>$N_{\\text{max}}$ : nombre de points prévu pour le prix<br/>$P_{\\text{min}}$ : montant de l'offre la moins chère (€)<br/>$P$ : montant de l'offre notée (€)" },
      { tex: 'R = t \\times M_{\\text{TTC}}', legende: "$R$ : retenue de garantie (€)<br/>$t$ : taux prévu au contrat, 5 % au plus<br/>$M_{\\text{TTC}}$ : montant des travaux toutes taxes comprises (€). Le contrat précise la base de calcul<br/>Dans certains marchés publics, le plafond est de 3 % pour une petite ou moyenne entreprise" }
    ],
    method: {
      title: "Ouvrir un dossier de consultation",
      steps: [
        "Lire le règlement de la consultation : date limite, documents à remettre, critères de choix et leur poids.",
        "Lire le CCAP : délais, pénalités, paiements, retenue de garantie, ordre de priorité des pièces.",
        "Lire le CCTP de son lot, puis les limites avec les autres lots.",
        "Comparer les plans, le CCTP et la pièce de prix. Noter chaque différence de quantité ou de matériel.",
        "Poser les questions par écrit avant la date fixée, puis remplir la pièce de prix sans oublier de poste."
      ]
    },
    example: {
      statement: "Pour rénover la ventilation d'un gymnase, le règlement prévoit 60 points pour le prix et 40 pour la valeur technique. L'entreprise A propose 96 000 € HT et obtient 31 en technique. L'entreprise B propose 88 000 € HT et obtient 24.<br/><br/>Quelle offre est retenue ?",
      steps: [
        "L'offre la moins chère est celle de B : elle obtient 60 points pour le prix.",
        "Note de prix de A :$$\\begin{aligned} N_{\\text{prix}} &= 60 \\times \\dfrac{88\\,000}{96\\,000} \\\\[8pt] N_{\\text{prix}} &= 55 \\end{aligned}$$",
        "Notes totales :$$\\begin{aligned} N_{\\text{A}} &= 55 + 31 = 86 \\\\[4pt] N_{\\text{B}} &= 60 + 24 = 84 \\end{aligned}$$"
      ],
      answer: "L'offre de A est retenue avec 86 points sur 100. B est moins-disante, car elle est la moins chère. A est mieux-disante : son offre est la meilleure sur l'ensemble des critères."
    },
    piege: "<strong>Compter sur un supplément pour un oubli dans la DPGF.</strong> Dans un marché à prix global et forfaitaire, l'entreprise s'engage sur le montant total pour réaliser tout l'ouvrage décrit. Un vase d'expansion oublié dans son tableau reste à sa charge.<br/><br/>Il faut donc vérifier soi-même les quantités, même quand le tableau est déjà rempli, et poser ses questions avant de remettre l'offre.",
    recap: [
      "Le maître d'ouvrage commande et paie, le maître d'œuvre conçoit et contrôle, l'entreprise réalise.",
      "Le CCTP contient la technique. Le CCAP contient les délais, les pénalités et les paiements.",
      "La DPGF détaille un forfait. Le BPU sert à payer les quantités réellement exécutées.",
      "Le mieux-disant n'est pas toujours le moins-disant.",
      "La réception fait démarrer trois garanties : parfait achèvement pendant 1 an, bon fonctionnement des équipements pendant 2 ans au moins, décennale pendant 10 ans."
    ]
  },

  quiz: [
    {
      q: "Un conseil départemental finance la rénovation d'un collège et signe les marchés de travaux. Quel est son rôle dans l'opération ?",
      options: ["Maître d'œuvre", "Maître d'ouvrage", "Contrôleur technique", "Entreprise titulaire"],
      answer: 1,
      correction: "Celui qui a besoin de l'ouvrage, le commande et le paie est le maître d'ouvrage. Le maître d'œuvre, souvent confondu avec lui, conçoit le projet et suit les travaux pour son compte."
    },
    {
      q: "Dans quel document un technicien trouve-t-il la puissance et le type de chaudière à installer ?",
      options: ["Le règlement de la consultation", "Le CCAP", "L'acte d'engagement", "Le CCTP"],
      answer: 3,
      correction: "Le CCTP décrit les ouvrages et leurs performances. Le CCAP, dont le nom est proche, fixe les règles administratives : délais, pénalités et paiements."
    },
    {
      q: "Le chantier a quatre jours de retard. Où l'entreprise vérifie-t-elle le montant de la pénalité journalière ?",
      options: ["Dans le CCAP", "Dans le CCTP", "Dans la DPGF", "Dans le BPU"],
      answer: 0,
      correction: "Les pénalités de retard font partie des clauses administratives, donc du CCAP. La DPGF et le BPU ne contiennent que des prix, et le CCTP que des exigences techniques."
    },
    {
      q: "Dans un marché à prix global et forfaitaire, une entreprise découvre après la signature qu'elle a oublié une pompe demandée au CCTP. Que se passe-t-il ?",
      options: [
        "Elle facture la pompe au prix du catalogue",
        "Elle retire la pompe et baisse son prix",
        "Elle fournit la pompe sans supplément de prix",
        "Elle demande au maître d'œuvre de payer la pompe"
      ],
      answer: 2,
      correction: "Le forfait couvre tout l'ouvrage décrit dans le marché. L'oubli de l'entreprise reste à sa charge. Un supplément n'est possible que si le maître d'ouvrage demande une prestation qui n'était pas prévue."
    },
    {
      q: "Un marché est conclu à prix unitaires. Le détail estimatif prévoit 200 m de tube, mais 185 m sont posés et constatés. Quelle longueur est payée ?",
      options: ["200 m, car le marché est signé", "185 m, car ils sont exécutés", "192,5 m, la moyenne des deux", "215 m, avec un supplément"],
      answer: 1,
      correction: "Avec des prix unitaires, le paiement suit les quantités réellement exécutées. Les quantités du détail estimatif servent à comparer les offres. Dans un forfait, au contraire, le montant ne dépendrait pas de la longueur posée."
    },
    {
      q: "L'entreprise transmet ses plans d'exécution de la chaufferie. Que fait le maître d'œuvre lorsqu'il donne son visa ?",
      options: [
        "Il vérifie qu'ils respectent le projet conçu",
        "Il refait les plans à la place de l'entreprise",
        "Il prononce la réception des travaux réalisés",
        "Il autorise le paiement de la retenue de garantie"
      ],
      answer: 0,
      correction: "Le visa atteste que les plans d'exécution de l'entreprise sont conformes aux dispositions du projet. La réception est une autre étape : elle a lieu à la fin des travaux et elle est prononcée par le maître d'ouvrage."
    },
    {
      q: "Une situation de travaux s'élève à 84 000 € TTC. Le contrat prévoit une retenue de garantie de 5 %. Combien l'entreprise reçoit-elle pour cette situation ?",
      options: ["4 200 €", "79 800 €", "80 000 €", "88 200 €"],
      answer: 1,
      correction: "La retenue vaut :$$0{,}05 \\times 84\\,000 = 4200\\ \\text{€}$$L'entreprise reçoit donc 84 000 − 4 200 = 79 800 €. La valeur 4 200 € est la somme gardée, et 88 200 € vient d'une addition au lieu d'une soustraction."
    },
    {
      q: "Un circulateur facile à remplacer tombe en panne 18 mois après la réception. Le bâtiment reste utilisable. Quelle garantie le propriétaire peut-il demander ?",
      options: [
        "La garantie de parfait achèvement",
        "La retenue de garantie du marché",
        "La garantie de bon fonctionnement",
        "La garantie décennale du constructeur"
      ],
      answer: 2,
      correction: "La garantie de bon fonctionnement couvre pendant 2 ans au moins les équipements que l'on peut séparer du bâtiment. Le parfait achèvement s'arrête au bout d'un an. La décennale vise les dommages graves, qui touchent la solidité ou rendent le bâtiment inutilisable."
    },
    {
      q: "Une entreprise titulaire confie le calorifugeage à un sous-traitant. Le travail est mal exécuté. Vers qui le maître d'ouvrage se tourne-t-il pour faire respecter le marché ?",
      options: [
        "Vers le maître d'œuvre, qui a visé les plans",
        "Vers le sous-traitant, qui a posé l'isolant",
        "Vers le coordonnateur SPS du chantier",
        "Vers l'entreprise titulaire du marché"
      ],
      answer: 3,
      correction: "Le maître d'ouvrage a signé avec l'entreprise titulaire. Elle répond de tout le marché, y compris de la part sous-traitée. Le sous-traitant est lié à elle, pas au maître d'ouvrage."
    }
  ],

  exercices: [
    {
      titre: "Payer un marché à prix unitaires",
      source: null,
      generate() {
        const m = v => fr(v, 0).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
        const p = pick([
          { t: "le chauffage d'un collège", a: "radiateurs posés", b: "tube acier posé", pa: [380, 520], pb: [28, 45], qa: [20, 40], qb: [20, 40] },
          { t: "la ventilation d'une mairie", a: "bouches de soufflage posées", b: "conduit circulaire posé", pa: [65, 110], pb: [35, 60], qa: [30, 60], qb: [16, 32] },
          { t: "les sanitaires d'un gymnase", a: "douches posées", b: "tube d'évacuation posé", pa: [290, 420], pb: [18, 30], qa: [8, 16], qb: [6, 14] }
        ]);
        const pa = rand(p.pa[0], p.pa[1]), pb = rand(p.pb[0], p.pb[1]);
        const ea = rand(p.qa[0], p.qa[1]), eb = 5 * rand(p.qb[0], p.qb[1]);
        let ra, rb, r, est;
        do {
          ra = ea + pick([-2, -1, 1, 2]); rb = eb + pick([-10, -5, 5, 10, 15]);
          r = ra * pa + rb * pb; est = ea * pa + eb * pb;
        } while (Math.abs(r - est) < 50);
        return {
          statement: `Une entreprise rénove ${p.t} dans un marché à prix unitaires. Le détail estimatif prévoyait ${ea} ${p.a} et ${eb} m de ${p.b}. À la fin du chantier, le relevé signé indique ${ra} ${p.a} et ${rb} m de ${p.b}.<br/><br/>Le bordereau fixe ${nb(pa)} € HT l'unité pour le premier poste et ${nb(pb)} € HT le mètre pour le second. Le conducteur de travaux prépare la facture finale.<br/><br/><strong>Quel est le montant à facturer, en euros HT ?</strong>`,
          answer: r, tolerance: 1, unit: '€',
          pieges: [est, ra * pa + eb * pb, ea * pa + rb * pb],
          hint: "Dans un marché à prix unitaires, on paie les quantités réellement exécutées. Les quantités du détail estimatif ne servent pas ici.",
          solution: [
            `Premier poste, avec la quantité exécutée :$$${ra} \\times ${pa} = ${m(ra * pa)}\\ \\text{€}$$`,
            `Second poste :$$${rb} \\times ${pb} = ${m(rb * pb)}\\ \\text{€}$$`,
            `Montant à facturer :$$${m(ra * pa)} + ${m(rb * pb)} = ${m(r)}\\ \\text{€ HT}$$`,
            `Le détail estimatif donnait ${nb(est)} € HT. L'écart vient des quantités, pas des prix.`
          ]
        };
      }
    },
    {
      titre: "Noter une offre",
      source: null,
      generate() {
        const m = v => fr(v, 0).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
        const p = pick([
          { t: "la rénovation de la chaufferie d'une école", min: [120, 190] },
          { t: "le remplacement de la centrale de traitement d'air d'une médiathèque", min: [70, 130] },
          { t: "la climatisation d'un centre administratif", min: [220, 380] }
        ]);
        const pts = pick([40, 50, 60]), tm = 100 - pts;
        const min = 1000 * rand(p.min[0], p.min[1]);
        const prix = 100 * Math.round(min * randFloat(1.05, 1.2, 3) / 100);
        const tech = rand(Math.round(0.6 * tm), Math.round(0.9 * tm));
        const np = parseFloat((pts * min / prix).toFixed(1));
        const tot = parseFloat((np + tech).toFixed(1));
        return {
          statement: `Claire prépare le rapport d'analyse des offres pour ${p.t}. Le règlement de la consultation prévoit ${pts} points pour le prix et ${tm} points pour la valeur technique. La note de prix est égale à ${pts} multiplié par le rapport entre l'offre la moins chère et l'offre notée.<br/><br/>L'offre la moins chère est de ${nb(min)} € HT. L'entreprise que Claire étudie propose ${nb(prix)} € HT et a obtenu ${tech} points pour la technique.<br/><br/><strong>Quelle est la note totale de cette entreprise sur 100, arrondie au dixième ?</strong>`,
          answer: tot, tolerance: 0.15, unit: 'points',
          pieges: [pts * prix / min + tech, pts + tech],
          hint: "L'offre notée est plus chère que la moins chère : sa note de prix doit être inférieure au maximum. Ajoute ensuite la note technique.",
          solution: [
            `Note de prix :$$\\begin{aligned} N_{\\text{prix}} &= ${pts} \\times \\dfrac{${m(min)}}{${m(prix)}} \\\\[8pt] N_{\\text{prix}} &= ${fr(np, 1)} \\end{aligned}$$`,
            `Note totale :$$${fr(np, 1)} + ${tech} = ${fr(tot, 1)}$$`,
            `Vérification : la note de prix est bien inférieure à ${pts}, le maximum réservé à l'offre la moins chère.`
          ]
        };
      }
    },
    {
      titre: "Somme reçue pour une situation de travaux",
      source: null,
      generate() {
        const m = v => fr(v, 0).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
        const p = pick([
          { t: "la chaufferie d'un gymnase", q: [180, 420] },
          { t: "la ventilation d'un immeuble de bureaux", q: [250, 700] },
          { t: "le plancher chauffant d'une salle des fêtes", q: [90, 210] }
        ]);
        const ht = 100 * rand(p.q[0], p.q[1]);
        const ttc = Math.round(ht * 1.2), ret = Math.round(ttc * 0.05), net = ttc - ret;
        return {
          statement: `Une entreprise a terminé une première partie des travaux sur ${p.t}. Elle envoie une demande de paiement, appelée situation de travaux, d'un montant de ${nb(ht)} € HT. La TVA est de 20 %.<br/><br/>Le contrat prévoit une retenue de garantie de 5 %, appliquée au montant TTC. La gérante veut savoir quelle somme arrivera sur le compte de l'entreprise.<br/><br/><strong>Quelle somme l'entreprise reçoit-elle, en euros TTC ?</strong>`,
          answer: net, tolerance: 2, unit: '€',
          pieges: [ht * 1.15, ht * 0.95, ttc],
          hint: "Passe d'abord au montant TTC. Calcule ensuite la retenue sur ce montant TTC, puis soustrais-la.",
          solution: [
            `Montant TTC :$$${m(ht)} \\times 1{,}20 = ${m(ttc)}\\ \\text{€}$$`,
            `Retenue de garantie :$$${m(ttc)} \\times 0{,}05 = ${m(ret)}\\ \\text{€}$$`,
            `Somme reçue :$$${m(ttc)} - ${m(ret)} = ${m(net)}\\ \\text{€}$$`,
            "Retirer 5 % à 20 % pour appliquer 15 % ne donne pas le bon résultat : les deux pourcentages ne portent pas sur le même montant."
          ]
        };
      }
    },
    {
      titre: "Trouver le bon document",
      type: 'libre',
      source: "D'après le sujet de BTS FED, session 2022",
      enonce: "Une entreprise répond à un appel d'offres pour un complexe industriel. Elle a reçu un plan de situation, un plan d'installation de chantier, un plan d'architecte, une DPGF, un CCTP et un CCAP.<br/><br/>La technicienne chargée du dossier doit réaliser quatre tâches.<br/><br/><strong>Pour chaque tâche, indique le document à ouvrir et justifie ton choix.<br/>1. Repérer l'emplacement de la chaufferie et du local électrique.<br/>2. Savoir quel lot raccorde électriquement la chaudière.<br/>3. Mettre en forme l'offre de prix.<br/>4. La pénalité est de 200 € par jour de retard. Vérifier cette valeur, puis calculer la pénalité pour 6 jours.</strong>",
      correction: [
        "<strong>1.</strong> Le plan d'architecte : il montre les locaux de chaque niveau. Le plan de situation montre seulement où se trouve le terrain.",
        "<strong>2.</strong> Le CCTP : il fixe les limites de prestations entre les lots.",
        "<strong>3.</strong> La DPGF : c'est le tableau à remplir pour détailler le prix global et forfaitaire.",
        "<strong>4.</strong> Le CCAP : il contient les délais et les pénalités.$$6 \\times 200 = 1200\\ \\text{€}$$"
      ]
    },
    {
      titre: "Compléter un dossier et comparer les offres",
      type: 'libre',
      source: "D'après le sujet de BTS FED, session 2020",
      enonce: "Pour construire un immeuble de bureaux, le dossier remis aux entreprises contient des plans d'architecte et de génie climatique, les cahiers des clauses administratives et le CCTP.<br/><br/>Trois entreprises répondent pour le lot chauffage. A propose 412 000 € HT avec un planning détaillé et obtient 82 sur 100 avec les critères du règlement. B propose 398 000 € HT et obtient 76. C propose 431 000 € HT et obtient 79.<br/><br/><strong>1. Quelle pièce manque dans le dossier pour que les entreprises puissent chiffrer leur offre de façon comparable ?<br/>2. Qu'appelle-t-on le moins-disant et le mieux-disant ? Identifie-les ici.<br/>3. Calcule, en pourcentage, l'écart de prix entre le mieux-disant et le moins-disant.</strong>",
      correction: [
        "<strong>1.</strong> Il manque la pièce de prix : la DPGF pour un marché au forfait, ou un bordereau des prix avec un détail quantitatif estimatif pour un marché à prix unitaires.",
        "<strong>2.</strong> Le moins-disant propose le prix le plus bas : c'est B. Le mieux-disant présente la meilleure offre sur l'ensemble des critères, comme le prix, la technique ou les délais : c'est A, avec 82 points.",
        "<strong>3.</strong> Écart rapporté à l'offre la moins chère :$$\\begin{aligned} \\dfrac{412\\,000 - 398\\,000}{398\\,000} &= 0{,}035 \\\\[8pt] &= 3{,}5\\ \\% \\end{aligned}$$Le maître d'ouvrage accepte de payer 3,5 % de plus pour une offre jugée meilleure."
      ]
    },
    {
      titre: "Replacer les étapes d'une opération",
      type: 'libre',
      source: null,
      enonce: "Une communauté de communes construit une piscine. Voici huit événements, donnés dans le désordre : remise des offres ; réception des travaux ; rédaction du programme ; visa des plans d'exécution ; avant-projet définitif ; choix du maître d'œuvre ; levée des réserves ; pose des réseaux.<br/><br/><strong>1. Remets ces événements dans l'ordre le plus courant.<br/>2. Indique l'acteur principal des étapes « programme », « visa » et « réception ».<br/>3. La réception a lieu le 15 mars 2027. Jusqu'à quelle date court chacune des trois garanties légales, pour leur durée minimale ?</strong>",
      correction: [
        "<strong>1.</strong> Rédaction du programme, choix du maître d'œuvre, avant-projet définitif, remise des offres, visa des plans d'exécution, pose des réseaux, réception des travaux, levée des réserves.",
        "<strong>2.</strong> Le programme et la réception relèvent du maître d'ouvrage. Le visa relève du maître d'œuvre.",
        "<strong>3.</strong> Les garanties partent de la réception. Le parfait achèvement court jusqu'au 15 mars 2028, soit 1 an. Le bon fonctionnement court jusqu'au 15 mars 2029, soit 2 ans. La décennale court jusqu'au 15 mars 2037, soit 10 ans."
      ]
    }
  ],

  probleme: {
    context: "En février 2027, une petite commune consulte des entreprises pour rénover la chaufferie de son école. Les travaux sont estimés à 185 000 € HT. Un bureau d'études assure la maîtrise d'œuvre.<br/><br/>Le règlement prévoit 50 points pour le prix, notés avec la formule du cours, et 50 points pour la valeur technique. L'entreprise Thermo-Est propose 178 000 € HT et obtient 42 points en technique. L'entreprise Chauffage du Lac propose 169 100 € HT et obtient 36 points.<br/><br/>Le CCAP fixe une pénalité de retard de 1/1000 du montant HT du marché par jour, et une retenue de garantie de 5 % du montant TTC. La TVA est de 20 %.",
    tasks: [
      "Identifier le maître d'ouvrage et le maître d'œuvre, puis la procédure de passation adaptée au montant estimé.",
      "Calculer la note totale de chaque entreprise et désigner l'offre retenue.",
      "L'entreprise retenue termine avec 6 jours de retard. Calculer la pénalité.",
      "Calculer la retenue de garantie sur la totalité du marché et expliquer à quoi elle sert.",
      "Dix mois après la réception, une fuite apparaît sur une soudure mal exécutée. Quelle garantie la commune fait-elle jouer, et auprès de qui ?"
    ],
    solutions: [
      "La commune est le maître d'ouvrage. Le bureau d'études est le maître d'œuvre.<br/><br/>185 000 € HT dépassent le seuil d'achat sans mise en concurrence, de 140 000 € HT en 2027, et restent loin du seuil des procédures formalisées. La commune utilise une procédure adaptée.",
      "L'offre la moins chère est celle de Chauffage du Lac, qui obtient 50 points pour le prix. Note de prix de Thermo-Est :$$50 \\times \\dfrac{169\\,100}{178\\,000} = 47{,}5$$Totaux :$$\\begin{aligned} N_{\\text{Thermo-Est}} &= 47{,}5 + 42 = 89{,}5 \\\\[4pt] N_{\\text{Lac}} &= 50 + 36 = 86 \\end{aligned}$$L'offre de Thermo-Est est retenue.",
      "Pénalité pour un jour :$$\\dfrac{178\\,000}{1000} = 178\\ \\text{€}$$Pour 6 jours :$$6 \\times 178 = 1068\\ \\text{€}$$",
      "Montant TTC du marché :$$178\\,000 \\times 1{,}20 = 213\\,600\\ \\text{€}$$Retenue :$$213\\,600 \\times 0{,}05 = 10\\,680\\ \\text{€}$$Cette somme garantit que l'entreprise corrigera les défauts notés à la réception ou signalés pendant le délai de garantie. Elle est rendue ensuite.",
      "La fuite apparaît moins d'un an après la réception et vient d'une mauvaise exécution. La commune fait jouer la garantie de parfait achèvement auprès de l'entreprise Thermo-Est, qui doit réparer."
    ],
    finalAnswer: "La commune, maître d'ouvrage, retient Thermo-Est par une procédure adaptée, avec 89,5 points. L'entreprise doit 1 068 € de pénalités, et 10 680 € sont retenus en garantie. Elle doit aussi réparer la fuite au titre du parfait achèvement."
  }
});
