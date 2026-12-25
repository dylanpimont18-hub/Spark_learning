/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-chiffrage.js
   Génie climatique : métré, déboursé sec, prix de vente, devis
   Taux de TVA vérifiés en décembre 2026
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-chiffrage',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: "Chiffrage d'une installation",
  subtitle: "Du plan au devis, sans travailler à perte",
  keywords: ['Métré', 'Déboursé sec', 'Coût de revient', 'Prix de vente', 'Marge', 'TVA', 'Devis', 'Temps de retour'],

  cours: {
    intro: "Une entreprise remplace le chauffage d'une maison. Elle connaît le prix des radiateurs et le salaire de ses monteurs. Pourtant, si elle s'arrête là, elle perd de l'argent.<br/><br/>Le véhicule, l'assurance, le bureau et les imprévus doivent aussi être payés. Le chiffrage les ajoute dans un ordre précis.",
    principe: "<strong>1. Le métré donne les quantités.</strong> On relève sur les plans les longueurs, les surfaces et le nombre d'appareils. On ajoute les chutes, puis on arrondit au conditionnement vendu : barre, couronne, rouleau.<br/><br/><strong>2. Le déboursé sec donne le coût direct du chantier.</strong> Il réunit les matériaux, la main-d'œuvre et le matériel utilisé, comme une nacelle louée. La main-d'œuvre se calcule avec un temps unitaire : le temps passé par un ouvrier pour poser un mètre de tube ou un appareil.<br/><br/><strong>3. Les frais donnent le coût de revient.</strong> Les frais de chantier concernent un seul chantier : installation, repas, bennes. Les frais généraux font vivre l'entreprise : loyer, comptabilité, assurances. Une fois par an, l'entreprise divise ses frais généraux par le total de ses déboursés secs : elle obtient le pourcentage à appliquer à chaque affaire. Au coût de revient, l'entreprise ne gagne rien et ne perd rien.<br/><br/><strong>4. La marge donne le prix de vente hors taxes.</strong> Elle couvre le bénéfice et les aléas. Dans ce cours, le taux de marge est exprimé par rapport au prix de vente. Certaines entreprises l'expriment par rapport au coût : il faut toujours vérifier.<br/><br/>Au quotidien, l'entreprise regroupe les frais et la marge dans un seul nombre, le <strong>coefficient de vente</strong>. Il suffit alors de multiplier le déboursé sec par ce coefficient.<br/><br/><strong>5. La TVA donne le prix payé par le client.</strong> L'entreprise la collecte pour l'État : elle ne fait pas partie de son gain.<table><tr><th>Taux de TVA, décembre 2026</th><th>Travaux concernés</th></tr><tr><td>5,5 %</td><td>Rénovation énergétique d'un logement achevé depuis plus de 2 ans, sous conditions : isolation, pompe à chaleur, régulation</td></tr><tr><td>10 %</td><td>Autres travaux d'amélioration ou d'entretien d'un logement achevé depuis plus de 2 ans</td></tr><tr><td>20 %</td><td>Construction neuve, bureaux et autres locaux non habités, et chaudière à gaz ou au fioul, même dans un logement ancien</td></tr></table><strong>Le devis est un engagement.</strong> Il indique notamment la date, les coordonnées de l'entreprise et du client, le lieu des travaux, le détail des quantités et des prix, les totaux hors taxes et toutes taxes comprises, et sa durée de validité. Une fois signé, il lie les deux parties.",
    diagram: {
      title: "Du déboursé sec au prix payé",
      svg: `
        <svg viewBox="0 0 360 236" role="img" aria-labelledby="ch-t ch-d">
          <title id="ch-t">Construction du prix, étape par étape</title>
          <desc id="ch-d">Les matériaux, la main-d'œuvre et le matériel forment le déboursé sec. On ajoute les frais pour obtenir le coût de revient, puis la marge pour obtenir le prix de vente hors taxes, puis la TVA pour obtenir le prix toutes taxes comprises.</desc>
          <rect class="trait-doux" x="5" y="8" width="72" height="34"/>
          <rect class="trait-doux" x="77" y="8" width="92" height="34"/>
          <rect class="trait-doux" x="169" y="8" width="66" height="34"/>
          <text class="texte" x="41" y="30" text-anchor="middle" font-size="13">Matériaux</text>
          <text class="texte" x="123" y="30" text-anchor="middle" font-size="13">Main-d'œuvre</text>
          <text class="texte" x="202" y="30" text-anchor="middle" font-size="13">Matériel</text>

          <rect class="trait" x="5" y="54" width="230" height="34"/>
          <rect class="trait-doux" x="235" y="54" width="44" height="34"/>
          <text class="accent" x="120" y="76" text-anchor="middle" font-size="13">Déboursé sec</text>
          <text class="texte" x="257" y="76" text-anchor="middle" font-size="13">Frais</text>
          <rect class="trait" x="5" y="100" width="274" height="34"/>
          <rect class="trait-doux" x="279" y="100" width="44" height="34"/>
          <text class="accent" x="142" y="122" text-anchor="middle" font-size="13">Coût de revient</text>
          <text class="texte" x="301" y="122" text-anchor="middle" font-size="13">Marge</text>
          <rect class="trait" x="5" y="146" width="318" height="34"/>
          <rect class="trait-doux" x="323" y="146" width="32" height="34"/>
          <text class="accent" x="164" y="168" text-anchor="middle" font-size="13">Prix de vente hors taxes (HT)</text>
          <text class="texte" x="339" y="168" text-anchor="middle" font-size="13">TVA</text>

          <rect class="trait" x="5" y="192" width="350" height="34"/>
          <text class="accent" x="180" y="214" text-anchor="middle" font-size="13">Prix toutes taxes comprises (TTC)</text>
        </svg>`,
      caption: "Chaque ligne reprend le total de la précédente et ajoute un élément. Les largeurs ne sont pas à l'échelle."
    },
    definitions: [
      { term: "Métré", def: "Relevé des quantités d'ouvrage à partir des plans : longueurs, surfaces, nombre d'appareils." },
      { term: "Temps unitaire", def: "Durée de travail d'un ouvrier pour réaliser une unité d'ouvrage, en heures par mètre ou en heures par appareil." },
      { term: "Déboursé sec", def: "Coût direct de l'ouvrage : matériaux, main-d'œuvre et matériel. Il ne contient ni frais, ni marge, ni TVA." },
      { term: "Coût de revient", def: "Déboursé sec augmenté des frais de chantier et des frais généraux. C'est le prix sous lequel l'entreprise perd de l'argent." },
      { term: "Marge", def: "Différence entre le prix de vente hors taxes et le coût de revient. Elle couvre le bénéfice et les aléas." },
      { term: "Coefficient de vente", def: "Nombre par lequel on multiplie le déboursé sec pour obtenir directement le prix de vente hors taxes. Il inclut les frais et la marge." }
    ],
    formulas: [
      { tex: 'D_{\\text{s}} = M + n_{\\text{h}} \\times c_{\\text{h}} + E', legende: "$D_{\\text{s}}$ : déboursé sec (€)<br/>$M$ : coût des matériaux, chutes comprises (€)<br/>$n_{\\text{h}}$ : nombre d'heures de main-d'œuvre (h)<br/>$c_{\\text{h}}$ : coût horaire d'un ouvrier, charges comprises (€/h)<br/>$E$ : coût du matériel utilisé (€)" },
      { tex: 'C_{\\text{r}} = D_{\\text{s}} + F_{\\text{c}} + F_{\\text{g}}', legende: "$C_{\\text{r}}$ : coût de revient (€)<br/>$F_{\\text{c}}$ : frais de chantier (€)<br/>$F_{\\text{g}}$ : part des frais généraux (€)" },
      { tex: 'P_{\\text{HT}} = \\dfrac{C_{\\text{r}}}{1 - t_{\\text{m}}}', legende: "$P_{\\text{HT}}$ : prix de vente hors taxes (€)<br/>$t_{\\text{m}}$ : taux de marge par rapport au prix de vente, en écriture décimale" },
      { tex: 'K = \\dfrac{P_{\\text{HT}}}{D_{\\text{s}}} = \\dfrac{1 + t_{\\text{f}}}{1 - t_{\\text{m}}}', legende: "$K$ : coefficient de vente, sans unité<br/>$t_{\\text{f}}$ : total des frais par rapport au déboursé sec, en écriture décimale<br/>La seconde écriture suppose que tous les frais sont en pourcentage du déboursé sec" },
      { tex: 'P_{\\text{TTC}} = P_{\\text{HT}} \\times (1 + t_{\\text{TVA}})', legende: "$P_{\\text{TTC}}$ : prix toutes taxes comprises (€)<br/>$t_{\\text{TVA}}$ : taux de TVA, en écriture décimale" },
      { tex: 'T_{\\text{r}} = \\dfrac{\\Delta I}{G}', legende: "Temps de retour brut, pour comparer deux solutions<br/>$T_{\\text{r}}$ : temps de retour (ans)<br/>$\\Delta I$ : supplément d'investissement (€)<br/>$G$ : économie annuelle (€/an)" }
    ],
    method: {
      title: "Établir un prix de vente",
      steps: [
        "Relever les quantités sur les plans, avec l'échelle, puis ajouter les chutes et arrondir au conditionnement vendu.",
        "Calculer le coût des matériaux, puis les heures avec les temps unitaires.",
        "Additionner matériaux, main-d'œuvre et matériel : c'est le déboursé sec.",
        "Ajouter les frais de chantier et les frais généraux : c'est le coût de revient.",
        "Diviser par 1 moins le taux de marge, retirer une éventuelle remise, puis appliquer la TVA en dernier."
      ]
    },
    example: {
      statement: "Une entreprise remplace les radiateurs et la tuyauterie d'une maison achevée en 1998. Les matériaux coûtent 2 400 €. Deux monteurs travaillent 12 h chacun, à 45 € de l'heure. Le matériel loué coûte 120 €.<br/><br/>Les frais de chantier représentent 8 % du déboursé sec et les frais généraux 17 %. L'entreprise vise une marge de 10 % du prix de vente. La TVA est de 10 %.<br/><br/>Quel prix annoncer au client ?",
      steps: [
        "Main-d'œuvre :$$2 \\times 12 \\times 45 = 1080\\ \\text{€}$$Déboursé sec :$$2400 + 1080 + 120 = 3600\\ \\text{€}$$",
        "Frais, soit 8 % + 17 % = 25 % du déboursé sec :$$3600 \\times 0{,}25 = 900\\ \\text{€}$$Coût de revient :$$3600 + 900 = 4500\\ \\text{€}$$",
        "Prix de vente hors taxes :$$P_{\\text{HT}} = \\dfrac{4500}{1 - 0{,}10} = 5000\\ \\text{€}$$La marge est de 500 €, soit bien 10 % de 5 000 €.",
        "Prix payé par le client :$$5000 \\times 1{,}10 = 5500\\ \\text{€}$$"
      ],
      answer: "Le devis s'élève à 5 000 € HT, soit 5 500 € TTC. Le coefficient de vente vaut 5000 ÷ 3600 ≈ 1,39."
    },
    piege: "<strong>Ajouter 10 % au coût pour obtenir 10 % de marge.</strong> Dans l'exemple, 4 500 € × 1,10 donne 4 950 €. La marge serait de 450 €, soit 9,1 % du prix de vente, et non 10 %.<br/><br/>Quand le taux est exprimé par rapport au prix de vente, il faut diviser le coût de revient par 1 moins ce taux. Contrôle ensuite : marge divisée par prix de vente.",
    recap: [
      "L'ordre est toujours le même : métré, déboursé sec, frais, marge, remise, TVA.",
      "Le déboursé sec contient les matériaux, la main-d'œuvre et le matériel, rien d'autre.",
      "Vendre au coût de revient, c'est travailler sans gain ni réserve pour les imprévus.",
      "Une marge exprimée sur le prix de vente impose une division, pas une multiplication.",
      "Le taux de TVA dépend du bâtiment et des travaux : on le vérifie à la date du devis."
    ]
  },

  quiz: [
    {
      q: "Quelle dépense fait partie du déboursé sec d'un chantier de ventilation ?",
      options: ["Le loyer des bureaux", "Les gaines posées", "L'assurance de l'entreprise", "Le salaire de la comptable"],
      answer: 1,
      correction: "Le déboursé sec réunit les dépenses directes : matériaux, main-d'œuvre de pose et matériel. Le loyer, l'assurance et la comptabilité existent même sans ce chantier : ce sont des frais généraux."
    },
    {
      q: "Le coût de revient d'une installation est de 8 000 €. L'entreprise veut une marge égale à 20 % du prix de vente. Quel est le prix de vente hors taxes ?",
      options: ["6 400 €", "8 200 €", "9 600 €", "10 000 €"],
      answer: 3,
      correction: "Le coût représente 80 % du prix de vente :$$\\dfrac{8000}{1 - 0{,}20} = 10\\,000\\ \\text{€}$$Avec 9 600 €, la marge serait de 1 600 €, soit 16,7 % du prix de vente : c'est une marge de 20 % sur le coût."
    },
    {
      q: "Sur un plan à l'échelle 1/50, un tronçon de tube mesure 12 cm. Quelle est sa longueur réelle ?",
      options: ["0,24 m", "2,4 m", "6 m", "60 m"],
      answer: 2,
      correction: "1 cm sur le plan représente 50 cm en réalité :$$12 \\times 50 = 600\\ \\text{cm} = 6\\ \\text{m}$$Diviser par 50 au lieu de multiplier donne 0,24 cm, une longueur impossible."
    },
    {
      q: "La pose d'un tube demande 0,25 h par mètre. Deux monteurs posent ensemble 48 m. Combien d'heures de main-d'œuvre faut-il chiffrer ?",
      options: ["6 h", "12 h", "24 h", "192 h"],
      answer: 1,
      correction: "Le temps unitaire est le temps d'un ouvrier :$$48 \\times 0{,}25 = 12\\ \\text{h}$$À deux, le travail dure 6 h, mais l'entreprise paie bien 2 fois 6 h, soit 12 h. Compter 24 h reviendrait à payer deux fois le même travail."
    },
    {
      q: "Le métré donne 47 m de tube. Il faut ajouter 10 % de chutes. Le tube est vendu en couronnes de 25 m. Combien de couronnes faut-il commander ?",
      options: ["1 couronne", "2 couronnes", "3 couronnes", "5 couronnes"],
      answer: 2,
      correction: "Longueur nécessaire :$$47 \\times 1{,}10 = 51{,}7\\ \\text{m}$$Deux couronnes ne donnent que 50 m. Il en faut 3. Sans les chutes, on aurait cru que 2 suffisaient."
    },
    {
      q: "Un devis de 2 000 € HT reçoit une remise de 5 %. La TVA est de 10 %. Quel montant le client paie-t-il ?",
      options: ["2 090 €", "2 100 €", "2 200 €", "2 300 €"],
      answer: 0,
      correction: "On retire la remise, puis on applique la TVA :$$2000 \\times 0{,}95 \\times 1{,}10 = 2090\\ \\text{€}$$Le montant 2 100 € vient de 10 % − 5 % = 5 %. Les deux taux ne portent pas sur la même somme, ils ne se soustraient donc pas."
    },
    {
      q: "En décembre 2026, une entreprise remplace une chaudière à gaz par un modèle à gaz neuf dans une maison de 1990. Quel taux de TVA applique-t-elle à la chaudière ?",
      options: ["0 %", "5,5 %", "10 %", "20 %"],
      answer: 3,
      correction: "Depuis le 1er mars 2025, les chaudières à gaz et au fioul sont au taux normal de 20 %, même dans un logement ancien. Une pompe à chaleur électrique pourrait bénéficier du taux de 5,5 %, sous conditions."
    },
    {
      q: "Une affaire est vendue 12 000 € HT pour un coût de revient de 10 800 €. Quel est le taux de marge par rapport au prix de vente ?",
      options: ["9 %", "10 %", "11,1 %", "90 %"],
      answer: 1,
      correction: "La marge est de 1 200 € :$$\\dfrac{1200}{12\\,000} = 0{,}10$$soit 10 %. Le résultat 11,1 % s'obtient en divisant par le coût de revient, et 90 % est la part du coût dans le prix."
    },
    {
      q: "Une entreprise accorde une remise qui ramène son prix exactement au coût de revient. Que se passe-t-il ?",
      options: [
        "Les frais généraux ne sont plus payés par le chantier",
        "La main-d'œuvre n'est plus payée par le chantier",
        "Le chantier paie ses frais, mais ne dégage aucun gain",
        "Le chantier dégage un gain égal à la remise accordée"
      ],
      answer: 2,
      correction: "Le coût de revient contient déjà le déboursé sec, les frais de chantier et les frais généraux. Tout est donc payé, mais il ne reste ni bénéfice ni réserve. Le moindre imprévu crée une perte."
    }
  ],

  exercices: [
    {
      titre: "Du plan à la longueur à commander",
      source: null,
      generate() {
        const p = pick([
          { t: "la boucle de chauffage d'un étage de bureaux", o: "de tube cuivre", x: [50, 100], cm: [38, 78] },
          { t: "le réseau de soufflage d'une salle de réunion", o: "de conduit circulaire", x: [20, 25], cm: [42, 95] },
          { t: "l'alimentation en eau froide d'un vestiaire", o: "de tube multicouche", x: [50, 100], cm: [30, 66] }
        ]);
        const x = pick(p.x), cm = rand(p.cm[0], p.cm[1]), ch = pick([5, 8, 10, 12]), v = pick([3, 4, 6]);
        const reel = parseFloat((cm * x / 100).toFixed(2));
        const L = parseFloat((reel + v * 2.5 + reel * ch / 100 + v * 2.5 * ch / 100).toFixed(1));
        const tot = parseFloat((reel + v * 2.5).toFixed(2));
        return {
          statement: `Inès réalise le métré pour ${p.t}. Sur le plan à l'échelle 1/${x}, elle mesure ${cm} cm de tracé horizontal. Le plan ne montre pas les parties verticales : il y en a ${v}, de 2,50 m chacune.<br/><br/>L'entreprise ajoute toujours ${ch} % à la longueur totale pour les chutes et les coupes.<br/><br/><strong>Quelle longueur ${p.o} faut-il prévoir, en mètres, arrondie au dixième ?</strong>`,
          answer: L, tolerance: 0.15, unit: 'm',
          pieges: [tot, reel * (1 + ch / 100), reel * (1 + ch / 100) + v * 2.5].filter(q => Math.abs(q - L) > 0.3),
          hint: "Convertis la longueur du plan en longueur réelle. Ajoute les parties verticales avant d'appliquer le pourcentage de chutes.",
          solution: [
            `Longueur horizontale réelle :$$${cm} \\times ${x} = ${fr(cm * x, 0)}\\ \\text{cm} = ${fr(reel, 2)}\\ \\text{m}$$`,
            `Longueur verticale :$$${v} \\times 2{,}50 = ${fr(v * 2.5, 2)}\\ \\text{m}$$`,
            `Longueur posée :$$${fr(reel, 2)} + ${fr(v * 2.5, 2)} = ${fr(tot, 2)}\\ \\text{m}$$`,
            `Avec les chutes :$$${fr(tot, 2)} \\times ${fr(1 + ch / 100, 2)} = ${fr(L, 1)}\\ \\text{m}$$`
          ]
        };
      }
    },
    {
      titre: "Calculer un déboursé sec",
      source: null,
      generate() {
        const m = v => fr(v, 0).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
        const p = pick([
          { t: "la pose de radiateurs dans une résidence étudiante", u: "radiateurs", q: [12, 30], pu: [240, 380], tu: [1.5, 2, 2.5], e: [80, 260], mat: "la location d'un monte-charge" },
          { t: "l'installation de bouches de ventilation dans une école", u: "bouches", q: [30, 60], pu: [45, 90], tu: [0.5, 0.75, 1], e: [250, 600], mat: "la location d'une nacelle" },
          { t: "le remplacement de ventilo-convecteurs dans un hôtel", u: "ventilo-convecteurs", q: [15, 40], pu: [420, 680], tu: [2, 2.5, 3], e: [150, 400], mat: "l'usage de l'outillage de sertissage" }
        ]);
        const q = 2 * rand(p.q[0] / 2, p.q[1] / 2), pu = 5 * rand(p.pu[0] / 5, p.pu[1] / 5), tu = pick(p.tu);
        const c = rand(38, 52), e = 10 * rand(p.e[0] / 10, p.e[1] / 10);
        const h = q * tu, mo = parseFloat((h * c).toFixed(1)), M = q * pu, ds = Math.round(M + mo + e);
        return {
          statement: `Une entreprise chiffre ${p.t}. Elle doit poser ${q} ${p.u}, au prix d'achat de ${nb(pu)} € HT l'unité, accessoires compris. Le temps unitaire de pose est de ${nb(tu, 2)} h par appareil.<br/><br/>L'équipe compte deux monteurs. Une heure de travail d'un monteur coûte ${c} € à l'entreprise. Il faut aussi prévoir ${nb(e)} € pour ${p.mat}.<br/><br/><strong>Quel est le déboursé sec de cette prestation, en euros, arrondi à l'unité ?</strong>`,
          answer: ds, tolerance: 2, unit: '€',
          pieges: [M + 2 * mo + e, M + mo / 2 + e, M + mo],
          hint: "Le temps unitaire correspond au travail d'un seul ouvrier. Le nombre de monteurs change la durée du chantier, pas le nombre d'heures payées.",
          solution: [
            `Matériaux :$$${q} \\times ${pu} = ${m(M)}\\ \\text{€}$$`,
            `Heures de main-d'œuvre :$$${q} \\times ${fr(tu, 2)} = ${fr(h, h % 1 ? 1 : 0)}\\ \\text{h}$$`,
            `Coût de la main-d'œuvre :$$${fr(h, h % 1 ? 1 : 0)} \\times ${c} = ${fr(mo, mo % 1 ? 1 : 0).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,')}\\ \\text{€}$$`,
            `Déboursé sec, en ajoutant ${nb(e)} € de matériel :$$D_{\\text{s}} = ${m(ds)}\\ \\text{€}$$`
          ]
        };
      }
    },
    {
      titre: "Du déboursé sec au prix de vente",
      source: null,
      generate() {
        const m = v => fr(v, 0).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
        const p = pick([
          { t: "la rénovation d'une chaufferie de copropriété", d: [220, 480] },
          { t: "la climatisation d'une pharmacie", d: [70, 150] },
          { t: "la ventilation double flux d'une crèche", d: [130, 290] }
        ]);
        const ds = 100 * rand(p.d[0], p.d[1]), fc = rand(5, 10), fg = rand(12, 20), mg = rand(6, 14);
        const f = Math.round(ds * (fc + fg) / 100), cr = ds + f, pv = Math.round(cr / (1 - mg / 100));
        return {
          statement: `Malik termine le chiffrage de ${p.t}. Le déboursé sec s'élève à ${nb(ds)} €. Son entreprise compte ${fc} % du déboursé sec pour les frais de chantier et ${fg} % du déboursé sec pour les frais généraux.<br/><br/>La direction demande une marge égale à ${mg} % du prix de vente hors taxes. Malik doit remplir la dernière ligne de l'offre.<br/><br/><strong>Quel est le prix de vente hors taxes, en euros, arrondi à l'unité ?</strong>`,
          answer: pv, tolerance: 3, unit: '€',
          pieges: [cr * (1 + mg / 100), ds * (1 + (fc + fg + mg) / 100), ds / (1 - mg / 100)],
          hint: "Calcule d'abord le coût de revient. La marge est exprimée par rapport au prix de vente : le coût de revient en représente donc le reste.",
          solution: [
            `Frais, soit ${fc} % + ${fg} % = ${fc + fg} % du déboursé sec :$$${m(ds)} \\times ${fr((fc + fg) / 100, 2)} = ${m(f)}\\ \\text{€}$$`,
            `Coût de revient :$$${m(ds)} + ${m(f)} = ${m(cr)}\\ \\text{€}$$`,
            `Prix de vente hors taxes :$$P_{\\text{HT}} = \\dfrac{${m(cr)}}{1 - ${fr(mg / 100, 2)}} = ${m(pv)}\\ \\text{€}$$`,
            `Contrôle : la marge vaut ${nb(pv - cr)} €, soit ${mg} % du prix de vente.`
          ]
        };
      }
    },
    {
      titre: "Remise et TVA sur un devis",
      source: null,
      generate() {
        const m = (v, d = 0) => { const [a, b] = fr(v, d).split('{,}'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (b ? '{,}' + b : ''); };
        const p = pick([
          { t: "remplacer une chaudière par une pompe à chaleur air-eau dans une maison de 1985", tv: 5.5, r: "Les conditions du taux de 5,5 % sont réunies", h: [95, 160] },
          { t: "refaire les sanitaires d'un appartement de 2005", tv: 10, r: "Les travaux d'amélioration de ce logement relèvent du taux de 10 %", h: [35, 90] },
          { t: "climatiser un cabinet comptable", tv: 20, r: "Le local n'est pas un logement : le taux est de 20 %", h: [60, 140] }
        ]);
        const ht = 100 * rand(p.h[0], p.h[1]), r = rand(2, 7);
        const net = ht * (100 - r) / 100, ttc = Math.round(net * (1 + p.tv / 100));
        return {
          statement: `Un client accepte un devis pour ${p.t}. Le prix de vente est de ${nb(ht)} € HT. Pour le remercier de sa fidélité, l'entreprise accorde une remise commerciale de ${r} % sur ce montant.<br/><br/>${p.r}. La secrétaire doit indiquer le total à payer en bas du devis.<br/><br/><strong>Quel est le montant toutes taxes comprises après remise, en euros, arrondi à l'unité ?</strong>`,
          answer: ttc, tolerance: 1, unit: '€',
          pieges: [ht * (1 + (p.tv - r) / 100), ht * (1 + p.tv / 100), net].filter(q => Math.abs(q - ttc) > 2),
          hint: "Applique la remise sur le montant hors taxes. Calcule ensuite la TVA sur le nouveau montant.",
          solution: [
            `Prix hors taxes après remise :$$${m(ht)} \\times ${fr(1 - r / 100, 2)} = ${m(net)}\\ \\text{€}$$`,
            `Prix toutes taxes comprises :$$${m(net)} \\times ${p.tv === 5.5 ? '1{,}055' : fr(1 + p.tv / 100, 2)} = ${m(ttc)}\\ \\text{€}$$`,
            "La TVA se calcule sur la somme réellement facturée, donc après la remise."
          ]
        };
      }
    },
    {
      titre: "Un chauffe-eau solaire est-il rentable ?",
      type: 'libre',
      source: "D'après le sujet de BTS FED, session 2019",
      enonce: "Un maître d'ouvrage hésite entre deux solutions pour produire l'eau chaude sanitaire d'un petit bâtiment.<br/><br/>La solution solaire coûte 6 120 € HT, avec une TVA de 20 %. Une subvention rembourse 30 % d'une dépense retenue de 4 900 € HT. La solution sans solaire coûte 3 200 € TTC.<br/><br/>Le solaire économise 3 931 kWh par an, au prix de 0,14 € TTC par kWh. Le maître d'ouvrage n'accepte la solution solaire que si le temps de retour est inférieur à 5 ans.<br/><br/><strong>1. Calcule le coût TTC de la solution solaire, subvention déduite.<br/>2. Calcule le supplément d'investissement.<br/>3. Calcule l'économie annuelle et le temps de retour.<br/>4. Quelle solution conseilles-tu ?</strong>",
      correction: [
        "<strong>1.</strong> Coût TTC :$$6120 \\times 1{,}20 = 7344\\ \\text{€}$$Subvention :$$4900 \\times 0{,}30 = 1470\\ \\text{€}$$Reste à payer :$$7344 - 1470 = 5874\\ \\text{€}$$",
        "<strong>2.</strong> Supplément par rapport à la solution sans solaire :$$5874 - 3200 = 2674\\ \\text{€}$$",
        "<strong>3.</strong> Économie annuelle :$$3931 \\times 0{,}14 = 550\\ \\text{€}$$Temps de retour :$$\\dfrac{2674}{550} = 4{,}9\\ \\text{ans}$$",
        "<strong>4.</strong> 4,9 ans est inférieur à 5 ans : la solution solaire répond au critère. L'écart est faible. Une subvention refusée ou une économie un peu plus basse changerait la conclusion."
      ]
    },
    {
      titre: "Le coefficient de vente de l'entreprise",
      type: 'libre',
      source: null,
      enonce: "Une entreprise de chauffage prépare ses prix pour l'année. L'an dernier, ses frais généraux s'élevaient à 90 000 € et le total de ses déboursés secs à 500 000 €. Elle compte aussi 7 % du déboursé sec pour les frais de chantier. Elle vise une marge de 10 % du prix de vente.<br/><br/>Un client demande le remplacement d'une chaufferie. Le déboursé sec est de 14 400 €.<br/><br/><strong>1. Calcule le pourcentage de frais généraux à appliquer.<br/>2. Calcule le coefficient de vente.<br/>3. Calcule le prix de vente hors taxes de la chaufferie.<br/>4. Les frais généraux augmentent, mais l'activité reste la même. Que doit faire l'entreprise ?</strong>",
      correction: [
        "<strong>1.</strong> Frais généraux rapportés aux déboursés secs :$$\\dfrac{90\\,000}{500\\,000} = 0{,}18$$soit 18 % du déboursé sec.",
        "<strong>2.</strong> Total des frais : 18 % + 7 % = 25 %.$$\\begin{aligned} K &= \\dfrac{1 + t_{\\text{f}}}{1 - t_{\\text{m}}} \\\\[8pt] K &= \\dfrac{1 + 0{,}25}{1 - 0{,}10} \\\\[8pt] K &\\approx 1{,}389 \\end{aligned}$$",
        "<strong>3.</strong> Prix de vente hors taxes :$$P_{\\text{HT}} = 14\\,400 \\times \\dfrac{1{,}25}{0{,}90} = 20\\,000\\ \\text{€}$$Avec le coefficient arrondi à 1,389, on trouve 20 002 € : l'écart vient de l'arrondi.",
        "<strong>4.</strong> Elle recalcule son coefficient. Sans cela, chaque affaire paie une part trop faible des frais, et la marge réelle diminue."
      ]
    },
    {
      titre: "Contrôler un devis avant l'envoi",
      type: 'libre',
      source: null,
      enonce: "Un apprenti prépare un devis pour remplacer les conduits de ventilation d'un immeuble de bureaux. Son déboursé sec est de 6 000 €. Les frais représentent 25 % du déboursé sec. L'entreprise veut une marge de 12 % du prix de vente.<br/><br/>Il écrit : coût de revient 7 500 € ; prix de vente 7 500 × 1,12 = 8 400 € HT ; TVA à 10 % ; total 9 240 € TTC. Le devis comporte la date, le nom du client, le lieu des travaux et le total TTC.<br/><br/><strong>1. Vérifie chaque calcul et corrige ce qui doit l'être.<br/>2. Quelle somme l'entreprise aurait-elle perdue en marge avec le prix de l'apprenti ?<br/>3. Cite trois informations qui manquent sur ce devis.</strong>",
      correction: [
        "<strong>1.</strong> Le coût de revient est exact :$$6000 \\times 1{,}25 = 7500\\ \\text{€}$$Le prix de vente ne l'est pas, car la marge est exprimée sur le prix de vente :$$\\dfrac{7500}{1 - 0{,}12} = 8523\\ \\text{€}$$Le taux de TVA ne convient pas non plus : des bureaux ne sont pas un logement, le taux est de 20 %.$$8523 \\times 1{,}20 = 10\\,228\\ \\text{€}$$",
        "<strong>2.</strong> Différence entre les deux prix hors taxes :$$8523 - 8400 = 123\\ \\text{€}$$La TVA n'entre pas dans cette comparaison, car elle revient à l'État.",
        "<strong>3.</strong> Il manque par exemple les coordonnées de l'entreprise, le détail des quantités et des prix unitaires, le total hors taxes, le taux horaire de main-d'œuvre et la durée de validité de l'offre."
      ]
    }
  ],

  probleme: {
    context: "Une entreprise répond à une consultation pour la ventilation d'un plateau de bureaux. Sur le plan à l'échelle 1/100, le conduit principal mesure 64 cm. Il faut ajouter 5 % de chutes. Ce conduit est vendu en barres de 3 m, à 14 € HT le mètre. Les autres matériaux coûtent 5 034 € HT.<br/><br/>La pose du conduit demande 0,35 h par mètre posé. Les autres tâches demandent 57,6 h. Le coût horaire est de 42 €. La location d'une nacelle coûte 640 €.<br/><br/>Les frais de chantier sont estimés à 900 € et les frais généraux à 15 % du déboursé sec. La marge visée est de 8 % du prix de vente. La TVA est de 20 %.",
    tasks: [
      "Calculer la longueur de conduit à acheter, en barres entières, et le coût total des matériaux.",
      "Calculer le nombre d'heures de main-d'œuvre, puis le déboursé sec.",
      "Calculer le coût de revient et le prix de vente hors taxes.",
      "Calculer le coefficient de vente et le prix toutes taxes comprises.",
      "Le client demande une remise de 3 % sur le prix hors taxes. Calculer la marge qui reste, en euros et en pourcentage du nouveau prix, puis donner un avis."
    ],
    solutions: [
      "Longueur posée : à l'échelle 1/100, 64 cm représentent 64 m. Avec les chutes :$$64 \\times 1{,}05 = 67{,}2\\ \\text{m}$$Nombre de barres :$$\\dfrac{67{,}2}{3} = 22{,}4$$On achète 23 barres, soit 69 m. Coût des matériaux :$$69 \\times 14 + 5034 = 6000\\ \\text{€}$$",
      "Heures, sur la longueur posée :$$64 \\times 0{,}35 + 57{,}6 = 80\\ \\text{h}$$Déboursé sec :$$\\begin{aligned} D_{\\text{s}} &= 6000 + 80 \\times 42 + 640 \\\\[4pt] D_{\\text{s}} &= 10\\,000\\ \\text{€} \\end{aligned}$$",
      "Coût de revient :$$\\begin{aligned} C_{\\text{r}} &= 10\\,000 + 900 + 0{,}15 \\times 10\\,000 \\\\[4pt] C_{\\text{r}} &= 12\\,400\\ \\text{€} \\end{aligned}$$Prix de vente hors taxes :$$P_{\\text{HT}} = \\dfrac{12\\,400}{1 - 0{,}08} = 13\\,478\\ \\text{€}$$",
      "Coefficient de vente :$$K = \\dfrac{13\\,478}{10\\,000} = 1{,}35$$Prix toutes taxes comprises :$$13\\,478 \\times 1{,}20 = 16\\,174\\ \\text{€}$$",
      "Nouveau prix hors taxes :$$13\\,478 \\times 0{,}97 = 13\\,074\\ \\text{€}$$Marge restante :$$13\\,074 - 12\\,400 = 674\\ \\text{€}$$En pourcentage du nouveau prix :$$\\dfrac{674}{13\\,074} = 0{,}052 = 5{,}2\\ \\%$$Une remise de 3 % retire plus d'un tiers de la marge, qui était de 1 078 €. L'entreprise peut l'accepter si le chantier présente peu d'aléas."
    ],
    finalAnswer: "L'offre est de 13 478 € HT, soit 16 174 € TTC, pour un déboursé sec de 10 000 € et un coefficient de vente de 1,35. Avec 3 % de remise, la marge passe de 8 % à 5,2 % du prix."
  }
});
