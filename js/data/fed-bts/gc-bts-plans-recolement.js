/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-plans-recolement.js
   Génie climatique : plans, schémas de principe, plan de récolement, DOE
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-plans-recolement',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: "Plans, schémas et récolement",
  subtitle: "Lire un plan, comprendre un schéma, garder la trace du réel",
  keywords: ['Schéma de principe', "Plan d'exécution", 'Échelle', 'Cartouche', 'Symboles', 'Récolement', 'DOE', 'Synthèse'],

  cours: {
    intro: "Une fuite apparaît au-dessus du faux plafond d'une école construite il y a six ans. Le plan indique une vanne d'arrêt à deux mètres du mur. Le technicien démonte une plaque, puis dix : la vanne est ailleurs.<br/><br/>Elle a été déplacée pendant le chantier et personne ne l'a noté. Le plan de récolement sert à éviter cette situation.",
    principe: "<strong>Un plan montre où. Un schéma de principe montre comment.</strong> Le plan représente les réseaux à l'échelle, dans le bâtiment. Le schéma de principe relie les appareils par des symboles, pour expliquer le fonctionnement. Il n'a pas d'échelle : une longueur mesurée dessus n'a aucun sens.<br/><br/><strong>Chaque document répond à une question.</strong><table><tr><th>Document</th><th>Ce qu'on y cherche</th></tr><tr><td>Plan de situation</td><td>Où se trouve le terrain dans la commune</td></tr><tr><td>Plan de masse</td><td>La place des bâtiments, des accès et des réseaux sur le terrain</td></tr><tr><td>Plan d'architecte</td><td>Les locaux, les murs, les portes, les gaines techniques</td></tr><tr><td>Coupe</td><td>Les hauteurs, les poutres, l'espace dans le faux plafond</td></tr><tr><td>Schéma de principe</td><td>Les appareils, leurs liaisons et le sens des fluides</td></tr><tr><td>Plan d'exécution</td><td>Les tracés, les diamètres et les altitudes pour poser l'ouvrage</td></tr><tr><td>Plan de synthèse</td><td>Tous les réseaux superposés, pour vérifier qu'ils ne se gênent pas</td></tr><tr><td>Plan de récolement</td><td>L'ouvrage tel qu'il a réellement été construit</td></tr></table><strong>Le cartouche se lit en premier.</strong> Il indique le nom du projet et du plan, la phase, l'échelle, la date et l'indice de révision. L'indice change à chaque modification : travailler avec un ancien indice, c'est poser l'ouvrage au mauvais endroit.<br/><br/><strong>Les plans se précisent avec le projet.</strong> On passe souvent du 1/200 à l'avant-projet sommaire au 1/100 à l'avant-projet définitif, puis au 1/50 pour les plans d'exécution.<br/><br/><strong>Le chantier modifie toujours un peu les plans.</strong> L'entreprise note chaque écart au fur et à mesure : tracé, diamètre, altitude, position d'une vanne. À la fin, elle met les plans d'exécution à jour : ils deviennent les plans de récolement.<br/><br/>Ils rejoignent le <strong>dossier des ouvrages exécutés (DOE)</strong>, avec les notices de fonctionnement, les prescriptions de maintenance, les fiches techniques et les garanties des fabricants. En marché public de travaux, l'entreprise le remet au maître d'œuvre quand elle demande la réception. Il est destiné au maître d'ouvrage, qui s'en sert pour exploiter, entretenir et modifier le bâtiment.",
    diagrams: [
      {
        title: "Lire un schéma de principe",
        svg: `
        <svg viewBox="0 0 360 306" role="img" aria-labelledby="pl-t1 pl-d1">
          <title id="pl-t1">Schéma de principe d'un départ mélangé vers des radiateurs</title>
          <desc id="pl-d1">L'eau chaude sort de la chaudière, traverse une vanne d'isolement, une vanne à trois voies et un circulateur, puis alimente les radiateurs. Le retour revient à la chaudière par une seconde vanne d'isolement. Une dérivation envoie une partie du retour dans la vanne à trois voies. Le vase d'expansion est raccordé sur le retour, entre la chaudière et la vanne.</desc>
          <rect class="trait" x="8" y="56" width="74" height="124"/>
          <text class="texte" x="45" y="122" text-anchor="middle" font-size="13">Chaudière</text>
          <rect class="trait" x="274" y="56" width="78" height="124"/>
          <text class="texte" x="313" y="122" text-anchor="middle" font-size="13">Radiateurs</text>
          <path class="chaud" d="M82 76H121M139 76H163M181 76H215M237 76H274"/>
          <path class="froid" d="M274 160H139M121 160H82M172 160V85M98 160V190"/>
          <path class="froid" d="M218 155.500L210 160L218 164.500M167.500 128L172 120L176.500 128"/>
          <path class="chaud" d="M252 71.500L260 76L252 80.500"/>
          <path class="trait" d="M121 70V82L139 70V82ZM121 154V166L139 154V166Z"/>
          <path class="trait" d="M163 70V82L181 70V82ZM166 85H178L172 76Z"/>
          <circle class="trait" cx="226" cy="76" r="11"/>
          <path class="trait" d="M218 68.500L237 76L218 83.500Z"/>
          <circle class="trait" cx="98" cy="204" r="14"/>
          <path class="trait" d="M84 204Q91 197 98 204T112 204"/>
          <text class="accent" x="130" y="58" text-anchor="middle" font-size="13">1</text>
          <text class="accent" x="130" y="186" text-anchor="middle" font-size="13">1</text>
          <text class="accent" x="172" y="58" text-anchor="middle" font-size="13">2</text>
          <text class="accent" x="226" y="56" text-anchor="middle" font-size="13">3</text>
          <text class="accent" x="122" y="209" text-anchor="middle" font-size="13">4</text>
          <text class="texte" x="8" y="22" font-size="13">Rouge : départ, eau chaude</text>
          <text class="texte" x="190" y="22" font-size="13">Bleu : retour, eau tiède</text>
          <text class="texte" x="8" y="250" font-size="13">1. Vanne d'isolement</text>
          <text class="texte" x="180" y="250" font-size="13">2. Vanne à trois voies</text>
          <text class="texte" x="8" y="276" font-size="13">3. Circulateur</text>
          <text class="texte" x="180" y="276" font-size="13">4. Vase d'expansion</text>
        </svg>`,
        caption: "Départ mélangé : la vanne à trois voies ajoute de l'eau de retour à l'eau de la chaudière. Schéma simplifié : la soupape de sécurité, le remplissage et la régulation ne sont pas dessinés."
      },
      {
        title: "Du plan d'exécution au plan de récolement",
        svg: `
        <svg viewBox="0 0 360 178" role="img" aria-labelledby="pl-t2 pl-d2">
          <title id="pl-t2">Un même tube, prévu puis réellement posé</title>
          <desc id="pl-d2">À gauche, le plan d'exécution place le tube à 1,20 m du mur, avec une vanne vers la droite. À droite, le plan de récolement montre le tube à 1,90 m du mur et la vanne déplacée vers la gauche.</desc>
          <text class="accent" x="88" y="20" text-anchor="middle" font-size="13">Prévu</text>
          <text class="accent" x="272" y="20" text-anchor="middle" font-size="13">Réalisé</text>
          <rect class="trait-doux" x="10" y="34" width="156" height="134"/>
          <rect class="trait-doux" x="194" y="34" width="156" height="134"/>
          <path class="froid" d="M10 90H116M134 90H166M194 122H242M260 122H350"/>
          <path class="trait" d="M116 84V96L134 84V96ZM242 116V128L260 116V128Z"/>
          <path class="axe" d="M36 36V88M32 43L36 35L40 43M32 81L36 89L40 81M220 36V120M216 43L220 35L224 43M216 113L220 121L224 113"/>
          <text class="texte" x="44" y="66" font-size="13">1,20 m</text>
          <text class="texte" x="228" y="82" font-size="13">1,90 m</text>
          <text class="texte" x="125" y="116" text-anchor="middle" font-size="13">vanne</text>
          <text class="texte" x="251" y="148" text-anchor="middle" font-size="13">vanne</text>
        </svg>`,
        caption: "Le tube a été écarté du mur pendant le chantier et la vanne a changé de place. Seul le plan de récolement permet de la retrouver."
      }
    ],
    definitions: [
      { term: "Échelle", def: "Rapport entre une longueur sur le plan et la longueur réelle, dans la même unité. À l'échelle 1/50, 1 cm sur le plan représente 50 cm." },
      { term: "Cartouche", def: "Cadre d'identification du plan : projet, titre, phase, échelle, date, numéro et indice de révision." },
      { term: "Indice de révision", def: "Lettre ou numéro qui change à chaque mise à jour du plan. Seul le dernier indice diffusé doit être utilisé." },
      { term: "Schéma de principe", def: "Représentation du fonctionnement d'une installation avec des symboles, sans échelle ni position réelle." },
      { term: "Plan de synthèse", def: "Plan qui superpose les réseaux de tous les lots pour repérer les croisements impossibles avant la pose." },
      { term: "Plan de récolement", def: "Plan mis à jour après les travaux. Il montre la position et les caractéristiques réelles de l'ouvrage." },
      { term: "DOE", def: "Dossier des ouvrages exécutés. Il contient les plans de récolement, les notices, les prescriptions de maintenance, les fiches techniques et les garanties." }
    ],
    formulas: [
      { tex: 'L_{\\text{réelle}} = L_{\\text{plan}} \\times n', legende: "Pour un plan à l'échelle $1/n$<br/>$L_{\\text{réelle}}$ : longueur réelle<br/>$L_{\\text{plan}}$ : longueur mesurée sur le plan, dans la même unité" },
      { tex: 'L_{\\text{réelle}} = L_{\\text{plan}} \\times \\dfrac{C_{\\text{réelle}}}{C_{\\text{plan}}}', legende: "Pour un plan agrandi ou réduit à l'impression<br/>$C_{\\text{réelle}}$ : cote écrite sur le plan (m)<br/>$C_{\\text{plan}}$ : longueur mesurée de cette même cote (cm)<br/>$L_{\\text{plan}}$ : longueur mesurée à convertir (cm)" },
      { tex: 'z_2 = z_1 - p \\times L', legende: "Altitude d'un tube posé en pente descendante<br/>$z_1$ : altitude au départ (m)<br/>$z_2$ : altitude à l'arrivée (m)<br/>$p$ : pente en écriture décimale, 0,02 pour 2 %<br/>$L$ : longueur horizontale (m)" }
    ],
    method: {
      title: "Lire un plan sans se tromper",
      steps: [
        "Lire le cartouche : titre, phase, échelle, date et indice. Vérifier que c'est le dernier indice.",
        "Lire la légende. Un même symbole peut varier d'un bureau d'études à l'autre.",
        "Contrôler l'échelle avec une cote écrite, surtout si le plan a été imprimé dans un autre format.",
        "Suivre le réseau dans le sens du fluide, sur le schéma de principe, puis retrouver chaque appareil sur le plan.",
        "Vérifier les hauteurs sur une coupe avant de valider un tracé.",
        "Pendant le chantier, noter chaque écart avec une cote prise depuis un mur ou un poteau."
      ]
    },
    example: {
      statement: "Un plan d'exécution au 1/50 a été imprimé en plus petit. Une porte cotée 0,90 m y mesure 0,9 cm. Un tronçon de conduit mesure 14 cm.<br/><br/>Quelle est la longueur réelle du conduit ?",
      steps: [
        "Contrôle de l'échelle : au 1/50, une porte de 0,90 m devrait mesurer 90 ÷ 50 = 1,8 cm. Elle mesure 0,9 cm : l'impression est réduite de moitié.",
        "Sur ce tirage, 0,9 cm représente 0,90 m, donc 1 cm représente 1 m.",
        "Longueur réelle :$$L_{\\text{réelle}} = 14 \\times \\dfrac{0{,}90}{0{,}9} = 14\\ \\text{m}$$"
      ],
      answer: "Le conduit mesure 14 m. Avec l'échelle écrite dans le cartouche, on aurait trouvé 7 m et commandé deux fois trop peu."
    },
    piege: "<strong>Faire confiance à l'échelle écrite sur un tirage réduit.</strong> Le cartouche indique l'échelle du plan au format d'origine. Un plan A1 imprimé en A3 est réduit de moitié : un plan au 1/50 devient un plan au 1/100.<br/><br/>Les cotes écrites, elles, restent justes. On les utilise toujours avant de mesurer à la règle.",
    recap: [
      "Le plan situe les ouvrages à l'échelle. Le schéma de principe explique le fonctionnement, sans échelle.",
      "On lit d'abord le cartouche, l'indice et la légende.",
      "Une cote écrite passe avant une longueur mesurée.",
      "Le plan de récolement montre l'ouvrage réel, avec les écarts du chantier.",
      "Le DOE réunit les plans de récolement, les notices et les prescriptions de maintenance pour le maître d'ouvrage."
    ]
  },

  quiz: [
    {
      q: "Un monteur mesure 8 cm entre la chaudière et le circulateur sur un schéma de principe. Que peut-il en déduire ?",
      options: [
        "La distance réelle, avec l'échelle du plan d'exécution",
        "Rien sur la distance, car ce schéma n'a pas d'échelle",
        "Que les deux appareils sont dans le même local",
        "La longueur de tube à commander, sans les chutes"
      ],
      answer: 1,
      correction: "Le schéma de principe montre les appareils et leurs liaisons. L'espace entre les symboles est choisi pour la lisibilité. Pour une distance ou un local, il faut ouvrir le plan d'exécution."
    },
    {
      q: "Un plan A1 à l'échelle 1/50 est imprimé en A3, soit une réduction de moitié. Quelle est l'échelle du tirage ?",
      options: ["1/25", "1/50", "1/75", "1/100"],
      answer: 3,
      correction: "Les longueurs dessinées sont divisées par 2. Un mètre mesurait 2 cm sur l'original et mesure 1 cm sur le tirage : l'échelle devient 1/100. Le cartouche, lui, affiche toujours 1/50."
    },
    {
      q: "Deux versions d'un même plan sont sur le chantier, avec les indices B et D. Laquelle faut-il utiliser ?",
      options: [
        "Le dernier indice diffusé, après vérification",
        "L'indice B, car il correspond au marché signé",
        "Les deux, en prenant la moyenne des cotes",
        "Celle qui porte le plus de cotes écrites"
      ],
      answer: 0,
      correction: "L'indice change à chaque modification. D est plus récent que B, mais il faut vérifier qu'aucun indice plus récent n'existe. Les anciens tirages doivent être retirés du chantier."
    },
    {
      q: "Quel document montre la position réelle d'une vanne déplacée pendant les travaux ?",
      options: ["Le plan de situation", "Le schéma de principe", "Le plan de récolement", "Le plan de l'avant-projet"],
      answer: 2,
      correction: "Le plan de récolement est mis à jour après les travaux. Les plans d'avant-projet datent d'avant le chantier, et le schéma de principe ne donne pas de position."
    },
    {
      q: "Un tube d'évacuation part à 2,80 m de hauteur et descend avec une pente de 2 % sur 15 m. À quelle hauteur arrive-t-il ?",
      options: ["2,50 m", "2,77 m", "2,78 m", "3,10 m"],
      answer: 0,
      correction: "La descente vaut :$$0{,}02 \\times 15 = 0{,}30\\ \\text{m}$$Le tube arrive donc à 2,80 − 0,30 = 2,50 m. Le résultat 2,77 m vient d'une pente prise à 0,2 %."
    },
    {
      q: "Sur le schéma d'un départ mélangé, quel est le rôle de la liaison entre le retour et la vanne à trois voies ?",
      options: [
        "Vider les radiateurs pendant l'entretien",
        "Absorber la dilatation de l'eau chauffée",
        "Mélanger de l'eau de retour à l'eau de départ",
        "Protéger l'installation contre la surpression"
      ],
      answer: 2,
      correction: "Cette liaison apporte de l'eau plus froide, venue des radiateurs. La vanne la mélange à l'eau de la chaudière pour régler la température envoyée. La dilatation est absorbée par le vase d'expansion et la surpression est évacuée par la soupape."
    },
    {
      q: "À qui le dossier des ouvrages exécutés est-il finalement destiné ?",
      options: [
        "Au fournisseur, pour établir ses garanties",
        "Au maître d'ouvrage, pour exploiter le bâtiment",
        "À l'entreprise, pour rédiger sa prochaine offre",
        "Au bureau d'études, pour concevoir le projet"
      ],
      answer: 1,
      correction: "L'entreprise le remet au maître d'œuvre, qui le vérifie, mais il sert au maître d'ouvrage : exploitation, maintenance, travaux futurs. À ce stade, la conception est terminée."
    },
    {
      q: "Une gaine et une poutre se croisent au même niveau. Quel document permet de le découvrir avant la pose ?",
      options: ["Le plan de synthèse", "Le schéma de principe", "Le plan de situation", "La notice de l'appareil"],
      answer: 0,
      correction: "Le plan de synthèse réunit les réseaux et la structure, avec leurs hauteurs. Un schéma de principe ne montre ni les poutres ni les altitudes, donc aucun conflit de ce type."
    },
    {
      q: "Pendant le chantier, un conduit est décalé de 40 cm. Quand le monteur doit-il noter cet écart ?",
      options: [
        "À la visite de maintenance de la première année",
        "Après la réception, pendant la levée des réserves",
        "Seulement si le diamètre du conduit a changé",
        "Dès la pose, avant la fermeture du faux plafond"
      ],
      answer: 3,
      correction: "Une fois le plafond fermé, le conduit n'est plus visible et la cote ne peut plus être prise facilement. Noter les écarts au fur et à mesure rend le récolement rapide et exact. Une position compte autant qu'un diamètre."
    }
  ],

  exercices: [
    {
      titre: "Mesurer sur un tirage réduit",
      source: null,
      generate() {
        const p = pick([
          { t: "un plan de chauffage", c: "la largeur d'un bureau", R: [3.6, 4.2, 4.8, 5.4], o: "le tronçon de tube entre deux radiateurs" },
          { t: "un plan de ventilation", c: "l'écart entre deux poteaux", R: [5, 6, 7.2], o: "le conduit principal du couloir" },
          { t: "un plan de plomberie", c: "la longueur d'un vestiaire", R: [6.4, 8, 9.6], o: "le collecteur d'eau froide" }
        ]);
        let n, k, R, c, u, a, faux;
        do {
          n = pick([50, 100]); k = pick([0.5, 0.71]); R = pick(p.R);
          c = parseFloat((R * 100 / n * k).toFixed(1));
          u = randFloat(4, 16, 1);
          a = parseFloat((u * R / c).toFixed(1)); faux = u * n / 100;
        } while (c < 1.5 || Math.abs(a - u) < 0.5);
        return {
          statement: `Sur le chantier, Yanis n'a qu'une photocopie réduite d'${p.t}. Le cartouche indique l'échelle 1/${n}, mais le format d'origine n'a pas été respecté à l'impression.<br/><br/>Il repère une cote écrite : ${p.c} vaut ${nb(R, 2)} m. À la règle, cette cote mesure ${nb(c, 1)} cm sur la photocopie. Il mesure ensuite ${p.o} : ${nb(u, 1)} cm.<br/><br/><strong>Quelle est la longueur réelle de ce tronçon, en mètres, arrondie au dixième ?</strong>`,
          answer: a, tolerance: Math.max(0.1, 0.01 * a), unit: 'm',
          pieges: [faux, u * c / R].filter(q => Math.abs(q - a) > Math.max(0.1, 0.01 * a)),
          hint: "L'échelle du cartouche n'est plus valable. Utilise la cote écrite pour savoir ce que représente 1 cm sur la photocopie.",
          solution: [
            `L'échelle 1/${n} donnerait ${nb(R * 100 / n, 1)} cm pour cette cote, et non ${nb(c, 1)} cm : le tirage est bien réduit.`,
            `Proportionnalité avec la cote connue :$$L_{\\text{réelle}} = ${fr(u, 1)} \\times \\dfrac{${fr(R, 2)}}{${fr(c, 1)}}$$`,
            `Résultat :$$L_{\\text{réelle}} = ${fr(a, 1)}\\ \\text{m}$$`,
            `Avec l'échelle du cartouche, Yanis aurait trouvé ${nb(faux, 1)} m.`
          ]
        };
      }
    },
    {
      titre: "Vérifier la hauteur sous faux plafond",
      source: null,
      generate() {
        const p = pick([
          { t: "le couloir d'une clinique", g: "un conduit de soufflage", D: [250, 315, 355, 400], e: [25, 50], H: [325, 350], po: [25, 40] },
          { t: "une salle de classe", g: "un conduit d'extraction", D: [160, 200, 250], e: [25, 30], H: [300, 330], po: [20, 35] },
          { t: "un hall de bureaux", g: "un tube d'eau glacée", D: [89, 114, 140], e: [30, 40], H: [290, 320], po: [25, 45] }
        ]);
        const D = pick(p.D), e = pick(p.e), H = rand(p.H[0], p.H[1]) / 100, po = rand(p.po[0], p.po[1]) / 100;
        const ext = parseFloat(((D + 2 * e) / 1000).toFixed(3));
        const a = parseFloat((H - po - 0.05 - ext - 0.06).toFixed(2));
        return {
          statement: `Le bureau d'études vérifie une coupe dans ${p.t}. La sous-face de la dalle est à ${nb(H, 2)} m du sol fini. Une poutre dépasse de ${nb(po, 2)} m sous la dalle. Sous cette poutre doit passer ${p.g}, de ${D} mm de diamètre extérieur, entouré d'un isolant de ${e} mm d'épaisseur.<br/><br/>On garde 5 cm entre la poutre et l'isolant. Le faux plafond et son ossature occupent 6 cm sous l'isolant.<br/><br/><strong>Quelle hauteur libre reste-t-il entre le sol et le faux plafond, en mètres, arrondie au centimètre ?</strong>`,
          answer: a, tolerance: 0.011, unit: 'm',
          pieges: [a + e / 1000, a + po, a + 2 * e / 1000].filter(q => Math.abs(q - a) > 0.02),
          hint: "Descends depuis la dalle en retirant chaque épaisseur. L'isolant entoure le conduit : il compte au-dessus et au-dessous.",
          solution: [
            `Encombrement du conduit isolé :$$${D} + 2 \\times ${e} = ${D + 2 * e}\\ \\text{mm} = ${fr(ext, 3)}\\ \\text{m}$$`,
            `Hauteur sous la poutre :$$${fr(H, 2)} - ${fr(po, 2)} = ${fr(H - po, 2)}\\ \\text{m}$$`,
            `On retire l'espace de 5 cm, le conduit isolé et le faux plafond :$$\\begin{aligned} h &= ${fr(H - po, 2)} - 0{,}05 - ${fr(ext, 3)} - 0{,}06 \\\\[4pt] h &= ${fr(a, 2)}\\ \\text{m} \\end{aligned}$$`,
            "Cette valeur se compare à la hauteur demandée par l'architecte. Si elle est trop faible, il faut changer le tracé ou la forme du conduit."
          ]
        };
      }
    },
    {
      titre: "Altitude d'un tube en pente",
      source: null,
      generate() {
        const p = pick([
          { t: "l'évacuation des condensats d'une centrale de traitement d'air", d: "le bac à condensats", f: "la chute d'eaux usées", p: [1, 1.5, 2], L: [8, 20], z: [260, 300] },
          { t: "l'évacuation des douches d'un gymnase, en sous-sol", d: "le premier siphon", f: "le collecteur principal", p: [1, 1.5, 2, 3], L: [10, 22], z: [220, 260] },
          { t: "la récupération d'eau de pluie d'un atelier", d: "l'entrée du tube", f: "la cuve", p: [1, 2, 3], L: [12, 25], z: [240, 290] }
        ]);
        const pe = pick(p.p), L = rand(p.L[0], p.L[1]), z = rand(p.z[0], p.z[1]) / 100;
        const d = parseFloat((pe * L / 100).toFixed(3)), a = parseFloat((z - d).toFixed(2));
        return {
          statement: `Un plan d'exécution représente ${p.t}. Le tube est accroché au plafond et descend régulièrement. Au départ, côté amont (${p.d}), son axe est à ${nb(z, 2)} m du sol.<br/><br/>La pente indiquée est de ${nb(pe, pe % 1 ? 1 : 0)} % et la longueur horizontale jusqu'à l'arrivée (${p.f}) est de ${L} m. Il faut inscrire l'altitude d'arrivée sur le plan de récolement.<br/><br/><strong>À quelle hauteur se trouve l'axe du tube à l'arrivée, en mètres, arrondie au centimètre ?</strong>`,
          answer: a, tolerance: 0.011, unit: 'm',
          pieges: [z + d, z - d / 10],
          hint: "Une pente de 1 % correspond à 1 cm de descente par mètre horizontal. Le tube arrive plus bas qu'il n'est parti.",
          solution: [
            `Pente en écriture décimale :$$${fr(pe, pe % 1 ? 1 : 0)}\\ \\% = ${fr(pe / 100, 3)}$$`,
            `Descente sur la longueur :$$${fr(pe / 100, 3)} \\times ${L} = ${fr(d, 3)}\\ \\text{m}$$`,
            `Altitude d'arrivée :$$z_2 = ${fr(z, 2)} - ${fr(d, 3)} = ${fr(a, 2)}\\ \\text{m}$$`
          ]
        };
      }
    },
    {
      titre: "Compléter un cartouche",
      type: 'libre',
      source: "D'après le sujet de BTS FED, session 2022",
      enonce: "Un bureau d'études diffuse le plan de masse d'un complexe industriel. Le cartouche indique le nom du projet, la phase APS, le numéro de planche 309 et l'indice a, avec la mention « 30 places de parking ». Les cases du titre du plan, de l'échelle et de la date de modification sont vides.<br/><br/>Sur ce plan, la façade principale mesure 24 cm. Une cote écrite indique qu'elle fait 48 m.<br/><br/><strong>1. Quel titre faut-il inscrire, et que signifie la phase APS ?<br/>2. Détermine l'échelle du plan.<br/>3. À quoi sert la ligne de l'indice a ?<br/>4. L'architecte ajoute une allée le mois suivant. Que doit devenir le cartouche ?</strong>",
      correction: [
        "<strong>1.</strong> Le titre est « Plan de masse ». APS signifie avant-projet sommaire : une étape de la conception, avant l'avant-projet définitif.",
        "<strong>2.</strong> Avec 48 m = 4 800 cm :$$\\dfrac{4800}{24} = 200$$Le plan est à l'échelle 1/200.",
        "<strong>3.</strong> Elle garde la trace d'une modification : son repère, son objet et sa date. Ici, la modification a concerné les 30 places de parking. Sans date, on ne sait pas si un tirage est antérieur ou postérieur au changement.",
        "<strong>4.</strong> Il faut créer l'indice b, avec la nouvelle date et l'objet « ajout d'une allée ». L'indice a reste dans la liste des modifications."
      ]
    },
    {
      titre: "Contrôler un DOE",
      type: 'libre',
      source: "D'après le sujet de BTS FED, session 2024",
      enonce: "À la fin de la rénovation d'une piscine, l'entreprise de génie climatique remet un dossier. Il contient les schémas de principe, les notices de fonctionnement, les prescriptions de maintenance et les garanties des fabricants.<br/><br/>Le contrat prévoit une pénalité de 80 € par jour de retard dans la remise d'un dossier complet. L'entreprise fournit la pièce manquante 12 jours après la date fixée.<br/><br/><strong>1. Que signifie DOE ? À quel moment et à qui l'entreprise le remet-elle ? Qui l'utilisera ensuite ?<br/>2. Quelle pièce essentielle manque dans ce dossier ?<br/>3. Donne deux situations où cette pièce sera utile.<br/>4. Calcule la pénalité.</strong>",
      correction: [
        "<strong>1.</strong> DOE signifie dossier des ouvrages exécutés. En marché public de travaux, l'entreprise le remet au maître d'œuvre quand elle demande la réception. Le maître d'ouvrage, puis l'exploitant, l'utilisent ensuite.",
        "<strong>2.</strong> Il manque les plans d'exécution conformes aux ouvrages réalisés, c'est-à-dire les plans de récolement.",
        "<strong>3.</strong> Par exemple, retrouver une vanne pour isoler une fuite, ou connaître le passage des tubes avant de percer une dalle. Ils servent aussi à préparer une extension du réseau.",
        "<strong>4.</strong> Pénalité :$$12 \\times 80 = 960\\ \\text{€}$$"
      ]
    },
    {
      titre: "Passer du schéma au chantier",
      type: 'libre',
      source: null,
      enonce: "Observe le schéma de principe du cours : une chaudière alimente des radiateurs par un départ mélangé.<br/><br/>Un monteur veut remplacer la chaudière sans vider les radiateurs. Un collègue propose de déplacer le vase d'expansion de l'autre côté de la vanne d'isolement du retour, vers les radiateurs.<br/><br/><strong>1. Nomme, dans l'ordre, les appareils que l'eau traverse entre la sortie de la chaudière et les radiateurs.<br/>2. Quelles vannes le monteur doit-il fermer pour isoler la chaudière ?<br/>3. Pourquoi la proposition du collègue pose-t-elle un problème ?<br/>4. Au débit nominal, les radiateurs reçoivent 1 200 L/h, dont 450 L/h viennent du retour par la dérivation. Quel débit traverse la chaudière ?</strong>",
      correction: [
        "<strong>1.</strong> La vanne d'isolement du départ, la vanne à trois voies, puis le circulateur.",
        "<strong>2.</strong> Les deux vannes d'isolement : celle du départ et celle du retour. Le circulateur doit être arrêté et la chaudière refroidie avant l'intervention.",
        "<strong>3.</strong> Avec la vanne du retour et celle du départ fermées, la chaudière ne serait plus reliée au vase. Si elle était remise en chauffe dans cet état, l'eau se dilaterait sans espace disponible et la pression monterait jusqu'à l'ouverture de la soupape.",
        "<strong>4.</strong> Les deux débits se rejoignent dans la vanne à trois voies :$$1200 - 450 = 750\\ \\text{L/h}$$"
      ]
    }
  ],

  probleme: {
    context: "Une entreprise pose la ventilation et la climatisation d'une école. Le chef d'équipe travaille avec un plan d'exécution au 1/50, imprimé en format réduit. Une porte cotée 0,90 m y mesure 0,9 cm. Le tube d'évacuation des condensats mesure 18 cm sur ce tirage.<br/><br/>Ce tube part à 2,75 m du sol, avec une pente de 2 %. Le faux plafond est prévu à 2,50 m. Il faut garder au moins 5 cm entre l'axe du tube et le faux plafond.<br/><br/>Pendant la pose, une poutre non repérée oblige à décaler le conduit d'air de 40 cm. Une vanne est aussi déplacée dans le local voisin.",
    tasks: [
      "Déterminer l'échelle réelle du tirage et la longueur réelle du tube.",
      "Calculer l'altitude du tube à l'arrivée et dire si le tracé est possible.",
      "Calculer la longueur maximale du tube avec cette pente, puis proposer une solution.",
      "Indiquer quel document aurait dû révéler le conflit avec la poutre.",
      "Dire ce que le chef d'équipe doit noter, quand il doit le faire, et dans quel dossier l'information arrive à la fin."
    ],
    solutions: [
      "0,9 cm représente 0,90 m, soit 90 cm :$$\\dfrac{90}{0{,}9} = 100$$Le tirage est au 1/100. Le tube mesure donc 18 × 100 = 1 800 cm, soit 18 m.",
      "Descente :$$0{,}02 \\times 18 = 0{,}36\\ \\text{m}$$Altitude d'arrivée :$$z_2 = 2{,}75 - 0{,}36 = 2{,}39\\ \\text{m}$$Le tube passerait 11 cm sous le faux plafond prévu. Ce tracé n'est pas possible.",
      "L'axe du tube doit rester au-dessus de 2,50 + 0,05 = 2,55 m. La descente disponible est de 2,75 − 2,55 = 0,20 m.$$L_{\\text{max}} = \\dfrac{0{,}20}{0{,}02} = 10\\ \\text{m}$$On peut raccorder le tube à une chute située à moins de 10 m ou installer une pompe de relevage des condensats. Réduire la pente demande l'accord du bureau d'études.",
      "Le plan de synthèse. Il superpose la structure et les réseaux, avec leurs altitudes. Une coupe à cet endroit aurait aussi montré la poutre.",
      "Il note la nouvelle position du conduit et celle de la vanne, avec des cotes prises depuis un mur ou un poteau. Il le fait dès la pose, avant la fermeture du faux plafond, et peut ajouter une photo.<br/><br/>Ces informations servent à établir les plans de récolement, qui sont placés dans le dossier des ouvrages exécutés."
    ],
    finalAnswer: "Le tirage est au 1/100 et le tube mesure 18 m. Il arriverait à 2,39 m, sous le faux plafond : sa longueur doit être limitée à 10 m, ou il faut relever les condensats. Les écarts du chantier sont notés dès la pose et reportés sur les plans de récolement du DOE."
  }
});
