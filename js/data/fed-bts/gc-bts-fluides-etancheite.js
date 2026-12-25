/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-fluides-etancheite.js
   Génie climatique : contrôle d'étanchéité du circuit frigorifique
   Textes de référence : règlement (UE) 2024/573 (articles 4 à 7),
   code de l'environnement (articles R. 543-79 et R. 543-82),
   arrêté du 29 février 2016 modifié.
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-fluides-etancheite',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Contrôle d\'étanchéité du circuit frigorifique',
  subtitle: 'Périodicité, recherche de fuite, épreuve à l\'azote et fiche d\'intervention',
  keywords: ['Contrôle d\'étanchéité', 'Recherche de fuite', 'Azote sec', 'Détecteur électronique', 'Fiche d\'intervention', 'Tonne équivalent CO₂', 'Vignette'],

  cours: {
    intro: 'Chaque printemps, un hôtel fait « remettre un peu de gaz » dans son groupe froid. Personne n\'a cherché la fuite. En cinq ans, la machine a perdu l\'équivalent de toute sa charge.<br/><br/>Une machine frigorifique ne consomme pas de fluide. S\'il en manque, c\'est qu\'il est parti. Chercher la fuite, la réparer et le prouver par écrit sont des obligations.',
    principe: '<strong>Quand contrôler ?</strong> Un contrôle est fait à la mise en service, puis à intervalles réguliers, et après toute modification du circuit. L\'intervalle dépend de la charge en tonnes équivalent CO₂ : plus une fuite serait grave, plus on contrôle souvent. Un système de détection permanent double l\'intervalle.<br/><br/><strong>Comment chercher ?</strong> Une <strong>méthode directe</strong> trouve l\'endroit de la fuite : détecteur électronique déplacé le long du circuit, eau savonneuse ou produit moussant, traceur fluorescent vu à la lampe UV. Une <strong>méthode indirecte</strong> fait soupçonner une fuite à partir du fonctionnement : pressions, températures, courant du compresseur, niveau de liquide, masse rechargée. Un soupçon se confirme toujours par une méthode directe.<br/><br/><strong>L\'épreuve à l\'azote.</strong> Sur un circuit neuf, ou réparé et vidé de son fluide, on introduit de l\'azote sec et on surveille la pression. L\'azote est inerte et ne contient pas d\'eau.<br/><br/><strong>Attention à la température.</strong> Dans un volume fermé, la pression absolue d\'un gaz est proportionnelle à sa température en kelvins. Si le local refroidit pendant la nuit, la pression baisse sans aucune fuite.',
    diagram: {
      title: 'Durée maximale entre deux contrôles',
      svg: `
        <svg viewBox="0 0 360 262" role="img" aria-labelledby="et-t et-d">
          <title id="et-t">Intervalle entre deux contrôles d'étanchéité selon la charge</title>
          <desc id="et-d">Entre 5 et 50 tonnes équivalent CO₂ : 12 mois sans système de détection, 24 mois avec. Entre 50 et 500 tonnes : 6 mois sans, 12 mois avec. À partir de 500 tonnes : 3 mois sans, 6 mois avec. Sous 5 tonnes, pas de contrôle périodique imposé. Pour les HFO, les seuils sont 1, 10 et 100 kg.</desc>
          <rect class="trait" x="66" y="36" width="284" height="42"/>
          <path class="trait" d="M161 36V78M256 36V78"/>
          <rect class="froid" x="66" y="116" width="284" height="42"/>
          <path class="froid" d="M161 116V158M256 116V158"/>
          <path class="axe" d="M10 186H352M345 181.500L353 186L345 190.500M66 180V192M161 180V192M256 180V192"/>
          <text class="texte" x="66" y="26" font-size="13">Sans système de détection</text>
          <text class="texte" x="66" y="106" font-size="13">Avec système de détection</text>
          <text class="texte" x="113" y="62" font-size="15" text-anchor="middle">12 mois</text>
          <text class="texte" x="208" y="62" font-size="15" text-anchor="middle">6 mois</text>
          <text class="texte" x="303" y="62" font-size="15" text-anchor="middle">3 mois</text>
          <text class="texte" x="113" y="142" font-size="15" text-anchor="middle">24 mois</text>
          <text class="texte" x="208" y="142" font-size="15" text-anchor="middle">12 mois</text>
          <text class="texte" x="303" y="142" font-size="15" text-anchor="middle">6 mois</text>
          <text class="texte" x="66" y="208" font-size="13" text-anchor="middle">5</text>
          <text class="texte" x="161" y="208" font-size="13" text-anchor="middle">50</text>
          <text class="texte" x="256" y="208" font-size="13" text-anchor="middle">500</text>
          <text class="texte-doux" x="350" y="208" font-size="13" text-anchor="end">t éq. CO₂</text>
          <text class="texte-doux" x="66" y="232" font-size="13" text-anchor="middle">1 kg</text>
          <text class="texte-doux" x="161" y="232" font-size="13" text-anchor="middle">10 kg</text>
          <text class="texte-doux" x="256" y="232" font-size="13" text-anchor="middle">100 kg</text>
          <text class="texte-doux" x="350" y="232" font-size="13" text-anchor="end">HFO</text>
          <text class="texte-doux" x="10" y="256" font-size="13">HFC : seuils en t éq. CO₂. HFO : seuils en kg.</text>
        </svg>`,
      caption: 'Périodicités du règlement (UE) 2024/573. À partir de 500 t éq. CO₂ (ou 100 kg de HFO), le système de détection est obligatoire sur les équipements fixes.'
    },
    definitions: [
      { term: 'Méthode directe', def: 'Recherche qui montre l\'endroit de la fuite : détecteur électronique, eau savonneuse, traceur fluorescent.' },
      { term: 'Méthode indirecte', def: 'Analyse du fonctionnement qui fait soupçonner une fuite : pressions, températures, courant du compresseur, niveaux, quantité rechargée.' },
      { term: 'Système de détection permanent', def: 'Dispositif fixe qui alerte l\'exploitant en cas de fuite. Il est vérifié au moins une fois tous les 12 mois.' },
      { term: 'Azote sec', def: 'Gaz inerte, sans humidité, livré en bouteille à très haute pression. Il s\'utilise toujours avec un détendeur.' },
      { term: 'Équipement hermétiquement scellé', def: 'Équipement dont les raccords sont brasés, soudés ou équivalents, étiqueté comme tel par le fabricant. S\'il contient moins de 10 tonnes équivalent CO₂ de HFC, il est dispensé du contrôle périodique.' },
      { term: 'Fiche d\'intervention', def: 'Formulaire officiel (Cerfa n° 15497) rempli par l\'opérateur à chaque manipulation de fluide. Elle est conservée au moins 5 ans par l\'opérateur et par le détenteur de l\'équipement.' },
      { term: 'Vignettes', def: 'La bleue indique que l\'équipement est sans fuite et donne la date limite du prochain contrôle. La rouge signale une fuite non réparée sur-le-champ.' }
    ],
    formulas: [
      { tex: 'T_{\\text{CO₂}} = \\dfrac{m \\times GWP}{1000}', legende: '$T_{\\text{CO₂}}$ : charge de l\'équipement (tonnes équivalent CO₂)<br/>$m$ : masse de fluide (kg)<br/>$GWP$ : potentiel de réchauffement planétaire du fluide' },
      { tex: 'p_2 = p_1 \\times \\dfrac{T_2}{T_1}', legende: '$p_1$, $p_2$ : pressions <strong>absolues</strong> de l\'azote au début et à la fin (bar)<br/>$T_1$, $T_2$ : températures <strong>en kelvins</strong> ($T = \\theta + 273$)<br/>Relation valable si le circuit est étanche' },
      { tex: '\\tau = \\dfrac{m_{\\text{ajoutée}}}{m_{\\text{nominale}}} \\times 100', legende: '$\\tau$ : taux de fuite sur la période (%)<br/>$m_{\\text{ajoutée}}$ : masse de fluide rajoutée pour revenir à la charge nominale (kg)<br/>$m_{\\text{nominale}}$ : charge nominale (kg)' }
    ],
    method: {
      title: 'De la recherche de fuite à la preuve écrite',
      steps: [
        'Lire les fiches d\'intervention précédentes : masses rajoutées, points déjà réparés. Calculer la charge en tonnes équivalent CO₂.',
        'Regarder et toucher : traces d\'huile, corrosion, vibrations, raccords, vannes, brasures.',
        'Chercher par une méthode directe, dans un air calme, avec un détecteur adapté au fluide. Confirmer le point trouvé avec de l\'eau savonneuse.',
        'Récupérer le fluide de la partie à ouvrir, puis réparer.',
        'Contrôler à l\'azote sec : détendeur réglé, montée par paliers, pression d\'essai donnée par la notice ou le dossier de l\'équipement. Noter pression, température et heure.',
        'Évacuer l\'azote, tirer au vide, recharger, puis refaire un contrôle après au moins 24 heures de fonctionnement et au plus tard un mois après la réparation.',
        'Remplir la fiche d\'intervention, la faire signer et poser la vignette.'
      ]
    },
    example: {
      statement: 'Le groupe d\'eau glacée d\'un hôtel contient 32 kg de R410A (GWP 2 088). Il n\'a pas de système de détection permanent. Après la réparation d\'une fuite, le circuit vide est mis sous azote un soir : 30,0 bar au manomètre, à 25 °C. Le lendemain, il fait 13 °C et le manomètre indique 28,7 bar. La pression atmosphérique vaut 1 bar et la lecture se fait à 0,1 bar près.<br/><br/>À quel intervalle faut-il contrôler ce groupe ? L\'épreuve montre-t-elle une fuite ?',
      steps: [
        'Charge en tonnes équivalent CO₂ :$$T_{\\text{CO₂}} = \\dfrac{32 \\times 2088}{1000} = 66{,}8\\ \\text{t éq. CO₂}$$La charge est comprise entre 50 et 500 tonnes, sans détection permanente : un contrôle tous les 6 mois au plus.',
        'Conversions pour l\'épreuve :$$\\begin{aligned} p_1 &= 30{,}0 + 1 = 31{,}0\\ \\text{bar} \\\\[4pt] T_1 &= 25 + 273 = 298\\ \\text{K} \\\\[4pt] T_2 &= 13 + 273 = 286\\ \\text{K} \\end{aligned}$$',
        'Pression attendue si le circuit est étanche :$$\\begin{aligned} p_2 &= 31{,}0 \\times \\dfrac{286}{298} \\\\[8pt] p_2 &= 29{,}75\\ \\text{bar} \\end{aligned}$$Au manomètre, on attend donc environ 28,75 bar.'
      ],
      answer: 'Le groupe doit être contrôlé au moins tous les 6 mois. La baisse de 1,3 bar s\'explique par le refroidissement de l\'azote : la valeur lue, 28,7 bar, correspond à la valeur attendue. L\'épreuve ne montre pas de fuite.'
    },
    piege: '<strong>Utiliser de l\'oxygène ou de l\'air comprimé à la place de l\'azote.</strong> C\'est une faute mortelle : l\'oxygène sous pression, au contact de l\'huile du circuit, peut provoquer une explosion. L\'air comprimé contient aussi de l\'oxygène et de l\'humidité.<br/><br/>On n\'utilise que de l\'azote sec, avec un détendeur, car une bouteille pleine est à une pression bien plus forte que celle supportée par le circuit. Le local est aéré : l\'azote remplace l\'oxygène de l\'air et peut asphyxier.',
    recap: [
      'L\'intervalle entre deux contrôles dépend de la charge en tonnes équivalent CO₂ : seuils à 5, 50 et 500 pour les HFC.',
      'Sans détection permanente : 12, 6 et 3 mois. Avec détection : 24, 12 et 6 mois.',
      'Une méthode indirecte fait soupçonner une fuite, une méthode directe la localise.',
      'L\'épreuve se fait à l\'azote sec, jamais à l\'oxygène, et la pression se corrige de la température.',
      'Une fuite se répare sans tarder, se recontrôle, et tout est écrit sur la fiche d\'intervention, conservée au moins 5 ans.'
    ]
  },

  quiz: [
    {
      q: 'Un groupe non scellé contient 60 tonnes équivalent CO₂ de R134a, sans système de détection permanent. Quel est l\'intervalle maximal entre deux contrôles ?',
      options: ['3 mois', '6 mois', '12 mois', '24 mois'],
      answer: 1,
      correction: 'La charge est comprise entre 50 et 500 tonnes équivalent CO₂ : 6 mois sans détection permanente. Les 12 mois s\'appliqueraient avec un système de détection.'
    },
    {
      q: 'Pour fixer la périodicité des contrôles d\'une machine au R32, quelle valeur compare-t-on aux seuils ?',
      options: [
        'La masse de fluide en kg, multipliée par le GWP puis divisée par 1 000',
        'La masse de fluide en kg, lue sur la plaque signalétique',
        'La puissance frigorifique de la machine, donnée en kilowatts',
        'La masse de fluide perdue au cours des douze derniers mois'
      ],
      answer: 0,
      correction: 'Pour un HFC comme le R32, les seuils sont en tonnes équivalent CO₂. La masse en kg sert directement de seuil pour les HFO, dont le GWP est très faible.'
    },
    {
      q: 'Pourquoi utilise-t-on de l\'azote sec pour l\'épreuve d\'étanchéité ?',
      options: [
        'Il réagit avec l\'huile et colore les points de fuite',
        'Il se liquéfie dans le circuit et remplit les tuyaux',
        'Il garde la même pression si la température varie',
        'Il est inerte et n\'apporte pas d\'eau dans le circuit'
      ],
      answer: 3,
      correction: 'L\'azote ne brûle pas, ne réagit pas avec l\'huile et ne laisse pas d\'humidité. Sa pression varie bien avec la température, comme pour tout gaz : il faut corriger la lecture.'
    },
    {
      q: 'Un circuit étanche est sous azote à 20 °C. La nuit, la température tombe à 8 °C. Que fait la pression ?',
      options: [
        'Elle reste constante, car aucune molécule ne sort',
        'Elle tombe à 40 % de sa valeur, comme la température',
        'Elle baisse d\'environ 4 %, sans qu\'il y ait de fuite',
        'Elle augmente, car l\'azote froid devient plus dense'
      ],
      answer: 2,
      correction: 'La pression absolue suit la température en kelvins :$$\\dfrac{273 + 8}{273 + 20} = 0{,}96$$Soit une baisse d\'environ 4 %. Faire le rapport des températures en degrés Celsius donne 40 %, ce qui n\'a pas de sens physique.'
    },
    {
      q: 'La surchauffe d\'une machine augmente de mois en mois. Que peut-on dire de cet indice ?',
      options: [
        'Il localise la fuite à la sortie de l\'évaporateur',
        'Il fait soupçonner une fuite, à confirmer sur place',
        'Il prouve que le circuit est étanche mais trop chargé',
        'Il dispense du contrôle périodique de cette année'
      ],
      answer: 1,
      correction: 'C\'est une méthode indirecte. La surchauffe peut augmenter à cause d\'un manque de fluide, mais aussi d\'un filtre bouché ou d\'un détendeur mal réglé. On confirme avec une méthode directe.'
    },
    {
      q: 'Une fuite est trouvée et l\'opérateur ne peut pas la réparer tout de suite. Que fait-il sur l\'équipement ?',
      options: [
        'Il pose la vignette rouge, qui signale la fuite',
        'Il pose la vignette bleue, avec une date proche',
        'Il retire toute vignette jusqu\'à la réparation',
        'Il complète la charge et reprogramme un contrôle'
      ],
      answer: 0,
      correction: 'La vignette rouge signale le défaut d\'étanchéité. En France, il faut agir dans les 4 jours ouvrés pour faire cesser la fuite, ou arrêter et vidanger l\'équipement. Recharger sans réparer revient à rejeter du fluide.'
    },
    {
      q: 'Une fuite vient d\'être réparée sur un groupe de 80 tonnes équivalent CO₂. Quand faut-il vérifier la réparation sur la machine en service ?',
      options: [
        'Dès la remise en route, avant une heure de marche',
        'Au prochain contrôle périodique, six mois plus tard',
        'Au moment du remplacement du compresseur',
        'Après 24 h de marche et avant un mois'
      ],
      answer: 3,
      correction: 'Le règlement demande un contrôle après au moins 24 heures de fonctionnement et au plus tard un mois après la réparation. Il faut laisser à la machine le temps de retrouver ses pressions normales. Attendre six mois serait trop long.'
    },
    {
      q: 'Que mentionne-t-on sur la fiche d\'intervention après une récupération de fluide ?',
      options: [
        'Le prix du fluide et le montant de la facture',
        'Le numéro de série de la pompe à vide',
        'La nature du fluide, sa masse et sa destination',
        'La température extérieure prévue le lendemain'
      ],
      answer: 2,
      correction: 'La fiche sert à suivre le fluide : sa nature, la quantité récupérée, l\'installation où il est envoyé et la quantité éventuellement réintroduite. Elle identifie aussi l\'opérateur et son attestation de capacité.'
    },
    {
      q: 'Un exploitant équipe son groupe de 60 tonnes équivalent CO₂ d\'un système de détection permanent. Quel effet sur les contrôles périodiques ?',
      options: [
        'Ils ne sont plus obligatoires',
        'Leur intervalle passe à 12 mois',
        'Leur intervalle passe à 3 mois',
        'Leur intervalle reste de 6 mois'
      ],
      answer: 1,
      correction: 'La détection permanente double l\'intervalle, de 6 à 12 mois. Elle ne supprime pas les contrôles : une petite fuite peut échapper au système, qui doit lui-même être vérifié tous les 12 mois.'
    }
  ],

  exercices: [
    {
      titre: 'Fixer la périodicité des contrôles',
      source: null,
      generate() {
        const c = pick([
          { t: 'la centrale frigorifique d\'un supermarché', f: 'R404A', g: 3922, m: [3, 60] },
          { t: 'la pompe à chaleur d\'une piscine', f: 'R410A', g: 2088, m: [4, 45] },
          { t: 'le groupe d\'eau glacée d\'un hôpital', f: 'R134a', g: 1430, m: [20, 280] },
          { t: 'la climatisation d\'un immeuble de bureaux', f: 'R32', g: 675, m: [9, 60] }
        ]);
        let m, t, detect;
        do { m = rand(c.m[0], c.m[1]); t = m * c.g / 1000; } while (t < 5.5 || (t > 47 && t < 53));
        detect = pick([true, false]);
        const cl = t < 50 ? 0 : 1;
        const a = (detect ? [24, 12] : [12, 6])[cl];
        return {
          statement: `Rachid prépare le planning d'entretien de ${c.t}. L'équipement, fixe et non scellé, contient ${m} kg de ${c.f} (GWP ${nb(c.g)}). Il ${detect ? "est équipé d'un" : "n'a pas de"} système de détection de fuite permanent.<br/><br/>Extrait de la réglementation :<br/><br/><table><tr><th>Charge (t éq. CO₂)</th><th>Sans détection</th><th>Avec détection</th></tr><tr><td>de 5 à moins de 50</td><td>12 mois</td><td>24 mois</td></tr><tr><td>de 50 à moins de 500</td><td>6 mois</td><td>12 mois</td></tr><tr><td>500 et plus</td><td>3 mois</td><td>6 mois</td></tr></table><br/><strong>Quel est l'intervalle maximal entre deux contrôles, en mois ?</strong>`,
          answer: a, tolerance: 0.2, unit: 'mois',
          pieges: [3, 6, 12, 24].filter(x => x !== a),
          hint: 'Les seuils du tableau ne sont pas en kilogrammes. Calcule d\'abord la charge en tonnes équivalent CO₂, puis choisis la bonne colonne.',
          solution: [
            `Charge de l'équipement :$$\\begin{aligned} T_{\\text{CO₂}} &= \\dfrac{m \\times GWP}{1000} \\\\[8pt] T_{\\text{CO₂}} &= \\dfrac{${m} \\times ${c.g}}{1000} \\\\[8pt] T_{\\text{CO₂}} &= ${fr(t, 1)}\\ \\text{t éq. CO₂} \\end{aligned}$$`,
            `Cette charge se situe dans la ligne « ${cl ? "de 50 à moins de 500" : "de 5 à moins de 50"} ».`,
            `L'équipement ${detect ? "a" : "n'a pas de"} ${detect ? "un " : ""}système de détection : l'intervalle maximal est de ${a} mois.`
          ]
        };
      }
    },
    {
      titre: 'Corriger la pression de l\'azote',
      source: null,
      generate() {
        const c = pick([
          { t: 'la liaison d\'un climatiseur, dans un bureau', p: [28, 40], a: [21, 27], b: [12, 16] },
          { t: 'le circuit d\'une chambre froide, dans un entrepôt', p: [18, 26], a: [15, 22], b: [3, 9] },
          { t: 'le réseau d\'une pompe à chaleur, en toiture', p: [26, 38], a: [22, 30], b: [6, 14] }
        ]);
        const p1 = rand(c.p[0], c.p[1]), t1 = rand(c.a[0], c.a[1]), t2 = rand(c.b[0], c.b[1]);
        const abs = parseFloat(((p1 + 1) * (t2 + 273) / (t1 + 273)).toFixed(2));
        const p2 = parseFloat((abs - 1).toFixed(1));
        return {
          statement: `Un soir, Camille met sous azote sec ${c.t}. Le manomètre indique ${p1},0 bar et la température du circuit est de ${t1} °C. Le lendemain matin, le circuit est à ${t2} °C.<br/><br/>Avant de lire le manomètre, Camille calcule la valeur attendue si le circuit est parfaitement étanche. La pression atmosphérique vaut 1 bar. On prend $T = \\theta + 273$.<br/><br/><strong>Quelle pression le manomètre doit-il indiquer, en bar, arrondie au dixième ?</strong>`,
          answer: p2, tolerance: 0.1, unit: 'bar',
          pieges: [p1, p1 * t2 / t1, abs],
          hint: 'La relation utilise des pressions absolues et des températures en kelvins. À la fin, reviens à la pression lue sur le manomètre.',
          solution: [
            `Conversions :$$\\begin{aligned} p_1 &= ${p1} + 1 = ${p1 + 1}\\ \\text{bar} \\\\[4pt] T_1 &= ${t1} + 273 = ${t1 + 273}\\ \\text{K} \\\\[4pt] T_2 &= ${t2} + 273 = ${t2 + 273}\\ \\text{K} \\end{aligned}$$`,
            `Pression absolue attendue :$$\\begin{aligned} p_2 &= p_1 \\times \\dfrac{T_2}{T_1} \\\\[8pt] p_2 &= ${p1 + 1} \\times \\dfrac{${t2 + 273}}{${t1 + 273}} = ${fr(abs, 2)}\\ \\text{bar} \\end{aligned}$$`,
            `Pression au manomètre :$$${fr(abs, 2)} - 1 = ${fr(p2, 1)}\\ \\text{bar}$$`,
            `Une valeur nettement plus basse que ${nb(p2, 1)} bar indiquerait une fuite.`
          ]
        };
      }
    },
    {
      titre: 'Taux de fuite annuel',
      source: null,
      generate() {
        const c = pick([
          { t: 'du groupe froid d\'une laiterie', f: 'R134a', m: [40, 90] },
          { t: 'de la climatisation d\'un cinéma', f: 'R410A', m: [18, 40] },
          { t: 'des chambres froides d\'un traiteur', f: 'R134a', m: [12, 30] }
        ]);
        let m, a1, a2, r;
        do {
          m = rand(c.m[0], c.m[1]);
          a1 = parseFloat((m * randFloat(0.02, 0.09, 3)).toFixed(1)); a2 = parseFloat((m * randFloat(0.02, 0.09, 3)).toFixed(1));
          r = parseFloat((100 * (a1 + a2) / m).toFixed(1));
        } while (Math.abs(a1 - a2) < 0.2 || r < 6);
        return {
          statement: `Jeanne relit les fiches d'intervention ${c.t}. La charge nominale est de ${m} kg de ${c.f}. En douze mois, deux techniciens différents ont rajouté ${nb(a1, 1)} kg en avril, puis ${nb(a2, 1)} kg en septembre, chaque fois pour revenir à la charge nominale.<br/><br/>Jeanne veut montrer au client que la fuite n'est pas négligeable.<br/><br/><strong>Quel est le taux de fuite sur l'année, en % de la charge nominale, arrondi au dixième ?</strong>`,
          answer: r, tolerance: 0.12, unit: '%',
          pieges: [100 * a2 / m, 100 * a1 / m, 100 * (a1 + a2) / (m - a1 - a2)],
          hint: 'Tout le fluide rajouté remplace du fluide perdu. Additionne les deux appoints avant de comparer à la charge.',
          solution: [
            `Masse rajoutée, donc perdue :$$${fr(a1, 1)} + ${fr(a2, 1)} = ${fr(a1 + a2, 1)}\\ \\text{kg}$$`,
            `Taux de fuite annuel :$$\\begin{aligned} \\tau &= \\dfrac{${fr(a1 + a2, 1)}}{${m}} \\times 100 \\\\[8pt] \\tau &= ${fr(r, 1)}\\ \\% \\end{aligned}$$`,
            `La fuite aurait dû être cherchée et réparée dès le premier appoint.`
          ]
        };
      }
    },
    {
      titre: 'La pompe à chaleur d\'une piscine',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'La déshumidification d\'une piscine est assurée par une pompe à chaleur fixe, non scellée, qui contient 9,5 kg de R410A. Son GWP est de 2 088 dans le règlement européen.<br/><br/><strong>1. Calcule la charge en tonnes équivalent CO₂.<br/>2. À quel intervalle faut-il contrôler l\'étanchéité, sans puis avec un système de détection permanent ?<br/>3. Une autre machine contient la même masse de R32 (GWP 675). L\'intervalle est-il le même ?</strong>',
      correction: [
        '<strong>1.</strong> Charge :$$\\begin{aligned} T_{\\text{CO₂}} &= \\dfrac{9{,}5 \\times 2088}{1000} \\\\[8pt] T_{\\text{CO₂}} &= 19{,}8\\ \\text{t éq. CO₂} \\end{aligned}$$',
        '<strong>2.</strong> La charge est comprise entre 5 et 50 tonnes équivalent CO₂. Il faut un contrôle au moins tous les 12 mois, ou tous les 24 mois avec un système de détection permanent.',
        '<strong>3.</strong> Avec du R32 :$$T_{\\text{CO₂}} = \\dfrac{9{,}5 \\times 675}{1000} = 6{,}4\\ \\text{t éq. CO₂}$$On reste entre 5 et 50 tonnes : l\'intervalle est le même, 12 ou 24 mois. Changer de fluide réduit l\'effet d\'une fuite, mais ne fait pas toujours changer de ligne dans le tableau.'
      ]
    },
    {
      titre: 'Une fuite un mardi matin',
      type: 'libre',
      source: null,
      enonce: 'Lors d\'un contrôle périodique, un mardi, tu trouves une fuite sur une vanne d\'un groupe d\'eau glacée. Le groupe contient 70 kg de R134a (GWP 1 430) dans un seul circuit. La pièce n\'est pas en stock.<br/><br/>Le client, qui travaille du lundi au vendredi, te demande de « remettre 5 kg pour tenir jusqu\'à la semaine prochaine ».<br/><br/><strong>1. Que réponds-tu au client ? Que poses-tu sur la machine ?<br/>2. Jusqu\'à quel jour au plus tard faut-il avoir agi, et que faire si la pièce n\'arrive pas ?<br/>3. Quelles étapes suivent la réparation ?<br/>4. Qui signe la fiche d\'intervention et combien de temps la garde-t-on ?</strong>',
      correction: [
        '<strong>1.</strong> On ne recharge pas un circuit qui fuit : le fluide ajouté partirait dans l\'air, et la fuite doit être réparée sans tarder. On pose la vignette rouge, qui signale le défaut d\'étanchéité, par-dessus la vignette bleue, et on marque le composant à réparer.',
        '<strong>2.</strong> La règle française laisse 4 jours ouvrés après le contrôle : mercredi, jeudi, vendredi et lundi. Il faut donc agir au plus tard le lundi suivant. Si la fuite n\'a pas pu être arrêtée, la machine est mise à l\'arrêt et vidangée dans ce même délai par un opérateur attesté.',
        '<strong>3.</strong> Récupérer le fluide, remplacer la vanne, contrôler à l\'azote sec, tirer au vide, recharger à la balance. Refaire ensuite un contrôle après au moins 24 heures de fonctionnement et au plus tard un mois après la réparation.',
        '<strong>4.</strong> La charge vaut :$$\\dfrac{70 \\times 1430}{1000} = 100{,}1\\ \\text{t éq. CO₂}$$Au-dessus de 5 tonnes équivalent CO₂, l\'opérateur et le détenteur signent tous les deux. Le détenteur garde l\'original. Chacun conserve un exemplaire au moins 5 ans.'
      ]
    },
    {
      titre: 'Choisir la bonne méthode de recherche',
      type: 'libre',
      source: null,
      enonce: 'Tu dois choisir une méthode dans chacun de ces cas :<br/><br/>• <strong>Cas 1.</strong> Un circuit neuf vient d\'être brasé. Il ne contient pas encore de fluide.<br/>• <strong>Cas 2.</strong> Un groupe en service, dans un local technique calme, a perdu 1 kg en un an. Tous les raccords sont accessibles.<br/>• <strong>Cas 3.</strong> Le détecteur électronique sonne près d\'un raccord où trois tubes se croisent.<br/>• <strong>Cas 4.</strong> Une unité extérieure est posée en toiture, un jour de grand vent.<br/><br/><strong>Propose une méthode pour chaque cas et justifie ton choix.</strong>',
      correction: [
        '<strong>Cas 1.</strong> L\'épreuve à l\'azote sec, avec de l\'eau savonneuse sur les brasures. Un détecteur de fluide ne servirait à rien : il n\'y a pas de fluide dans le circuit.',
        '<strong>Cas 2.</strong> Le détecteur électronique adapté au fluide, déplacé lentement le long des raccords. Il est sensible aux petites fuites. Un détecteur utilisé pour ces contrôles doit repérer une fuite de 5 g par an et être vérifié au moins tous les 12 mois.',
        '<strong>Cas 3.</strong> L\'eau savonneuse. Le détecteur a trouvé la zone, les bulles montrent le point exact.',
        '<strong>Cas 4.</strong> Le vent disperse le fluide et trompe le détecteur. On attend une accalmie, on protège la zone, ou on utilise l\'eau savonneuse sur les points accessibles. La recherche de traces d\'huile aide aussi. Une autre réponse est acceptable si elle tient compte du vent.'
      ]
    }
  ],

  probleme: {
    context: 'Le groupe d\'eau glacée d\'une clinique contient 45 kg de R134a (GWP 1 430). Il est fixe, non scellé, et n\'a pas de système de détection permanent. En un an, 3,2 kg de fluide ont été rajoutés.<br/><br/>Tu trouves la fuite sur un raccord, tu récupères le fluide et tu répares. Le circuit est mis sous azote sec : 18,0 bar au manomètre, à 24 °C. Le lendemain, à 14 °C, le manomètre indique 17,3 bar. La lecture se fait à 0,1 bar près et la pression atmosphérique vaut 1 bar.<br/><br/>La réparation date du 2 mars. Le groupe redémarre le 3 mars à 9 h et tourne sans arrêt.',
    tasks: [
      'Calculer la charge en tonnes équivalent CO₂ et donner l\'intervalle maximal entre deux contrôles. Que change un système de détection permanent ?',
      'Calculer le taux de fuite annuel et l\'effet de serre du fluide perdu.',
      'Un collègue affirme : « On a perdu 0,7 bar, ça fuit encore. » Vérifier par le calcul.',
      'Entre quelles dates faut-il refaire le contrôle d\'étanchéité après la réparation ?',
      'Citer six informations à porter sur la fiche d\'intervention.'
    ],
    solutions: [
      'Charge :$$\\dfrac{45 \\times 1430}{1000} = 64{,}4\\ \\text{t éq. CO₂}$$Elle est comprise entre 50 et 500 tonnes équivalent CO₂ : un contrôle au moins tous les 6 mois. Avec un système de détection permanent, l\'intervalle passe à 12 mois.',
      'Taux de fuite :$$\\dfrac{3{,}2}{45} \\times 100 = 7{,}1\\ \\%$$Effet de serre du fluide perdu :$$\\dfrac{3{,}2 \\times 1430}{1000} = 4{,}6\\ \\text{t éq. CO₂}$$',
      'On utilise des pressions absolues et des kelvins :$$\\begin{aligned} p_2 &= (18{,}0 + 1) \\times \\dfrac{14 + 273}{24 + 273} \\\\[8pt] p_2 &= 19{,}0 \\times \\dfrac{287}{297} \\\\[8pt] p_2 &= 18{,}4\\ \\text{bar} \\end{aligned}$$Au manomètre, on attend 17,4 bar et on lit 17,3 bar. L\'écart de 0,1 bar est de l\'ordre de la précision de lecture : la baisse vient du refroidissement. L\'épreuve ne montre pas de fuite. En cas de doute, on prolonge l\'essai et on contrôle le raccord à l\'eau savonneuse.',
      'Le contrôle se fait après au moins 24 heures de fonctionnement, soit à partir du 4 mars à 9 h, et au plus tard un mois après la réparation, soit le 2 avril.',
      'Par exemple : l\'identité de l\'opérateur et son numéro d\'attestation de capacité ; l\'équipement et sa charge ; la date et la nature de l\'intervention ; l\'emplacement de la fuite et la réparation faite ; la nature et la masse du fluide récupéré, avec sa destination ; la masse de fluide réintroduite ; le résultat du contrôle d\'étanchéité ; les signatures de l\'opérateur et du détenteur.'
    ],
    finalAnswer: 'Le groupe, avec 64,4 tonnes équivalent CO₂, doit être contrôlé tous les 6 mois. La baisse de pression vient de la température et non d\'une fuite. Le contrôle après réparation se fait entre le 4 mars à 9 h et le 2 avril.'
  }
});
