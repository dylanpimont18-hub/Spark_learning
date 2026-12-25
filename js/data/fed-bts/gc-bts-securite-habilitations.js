/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-securite-habilitations.js
   Génie climatique : habilitations, consignation et travail à chaud
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-securite-habilitations',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: "Intervenir en sécurité",
  subtitle: "Habilitations, conduite d'engins, consignation, travail à chaud et EPI",
  keywords: ['Habilitation électrique', 'Consignation', 'Permis de feu', 'CACES', 'Attestation d\'aptitude', 'EPI'],

  cours: {
    intro: "Un technicien ouvre une bride sur une pompe arrêtée. L'eau encore sous pression jaillit, et le moteur redémarre : l'automate a donné l'ordre.<br/><br/>Arrêter une machine ne suffit pas. Avant d'intervenir, il faut avoir le droit de le faire, savoir le faire et rendre l'installation sûre.",
    principe: "<strong>Avoir le droit d'intervenir.</strong> Selon la tâche, il faut un titre différent : habilitation électrique, attestation d'aptitude pour les fluides frigorigènes, autorisation de conduite pour une nacelle ou un chariot. L'employeur délivre l'habilitation et l'autorisation de conduite, après une formation.<br/><br/><strong>Consigner.</strong> La consignation sépare l'équipement de toutes ses énergies et empêche leur retour : électricité, eau sous pression, vapeur, ressort, charge suspendue. Elle se termine toujours par une vérification.<br/><br/><strong>Travailler à chaud.</strong> Souder, meuler ou découper produit une flamme ou des étincelles. Un permis de feu écrit les mesures à prendre avant, pendant et après. Un feu peut couver : l'INRS recommande de surveiller les lieux au moins deux heures après l'arrêt.<br/><br/><strong>Se protéger.</strong> L'équipement de protection individuelle (EPI) complète les mesures précédentes. L'employeur le fournit gratuitement, l'entretient et veille à ce qu'il soit porté.",
    diagram: {
      title: "Les étapes d'une consignation électrique",
      svg: `
        <svg viewBox="0 0 360 276" role="img" aria-labelledby="sec-t sec-d">
          <title id="sec-t">Les cinq étapes d'une consignation électrique</title>
          <desc id="sec-d">Cinq étapes de haut en bas, reliées par des flèches : séparer, condamner, identifier, vérifier l'absence de tension, mettre à la terre et en court-circuit.</desc>
          <path class="trait-doux" d="M44 8h308v36h-308zM44 60h308v36h-308zM44 112h308v36h-308zM44 216h308v52h-308z"/>
          <path class="trait" d="M44 164h308v36h-308z"/>
          <path class="axe" d="M198 44V58M194 53L198 59L202 53M198 96V110M194 105L198 111L202 105M198 148V162M194 157L198 163L202 157M198 200V214M194 209L198 215L202 209"/>
          <text class="accent" x="24" y="31" font-size="16" text-anchor="middle">1</text>
          <text class="accent" x="24" y="83" font-size="16" text-anchor="middle">2</text>
          <text class="accent" x="24" y="135" font-size="16" text-anchor="middle">3</text>
          <text class="accent" x="24" y="187" font-size="16" text-anchor="middle">4</text>
          <text class="accent" x="24" y="247" font-size="16" text-anchor="middle">5</text>
          <text class="texte" x="56" y="31" font-size="13">Séparer de toutes les sources</text>
          <text class="texte" x="56" y="83" font-size="13">Condamner en position ouverte</text>
          <text class="texte" x="56" y="135" font-size="13">Identifier l'équipement sur place</text>
          <text class="accent" x="56" y="187" font-size="13">Vérifier l'absence de tension</text>
          <text class="texte" x="56" y="238" font-size="13">Mettre à la terre et en court-circuit</text>
          <text class="texte-doux" x="56" y="257" font-size="13">(pas toujours exigé en basse tension)</text>
        </svg>`,
      caption: "L'ordre compte. Tant que l'absence de tension n'est pas vérifiée, l'installation est considérée comme sous tension."
    },
    definitions: [
      { term: "Habilitation électrique", def: "Reconnaissance, par l'employeur, de la capacité d'une personne à effectuer en sécurité des opérations précises. Le titre porte un symbole, comme B1V ou BR." },
      { term: "Lire un symbole", def: "B : basse et très basse tension. H : haute tension.<br/>0 : travaux non électriques. 1 : exécutant. 2 : chargé de travaux.<br/>S : intervention élémentaire. R : intervention générale. C : consignation. E : opération spécifique, par exemple le mesurage.<br/>V : travaux au voisinage renforcé de pièces nues sous tension." },
      { term: "Autorisation de conduite", def: "Document délivré par l'employeur pour conduire, par exemple, une nacelle ou un chariot élévateur. L'employeur vérifie d'abord les compétences, la connaissance des lieux et l'attestation médicale." },
      { term: "CACES", def: "Certificat d'aptitude à la conduite en sécurité, obtenu après un test. Il prouve des compétences. Il ne remplace pas l'autorisation de conduite." },
      { term: "Attestation d'aptitude", def: "Titre personnel exigé pour manipuler les fluides frigorigènes. L'entreprise, elle, doit posséder une attestation de capacité." },
      { term: "Consignation", def: "Suite d'opérations qui met un équipement hors énergie, l'y maintient et le vérifie, pour protéger ceux qui y travaillent." },
      { term: "Permis de feu", def: "Document qui autorise un travail par point chaud à un endroit et un moment donnés, avec les mesures contre l'incendie." }
    ],
    formulas: [
      { tex: "I = \\dfrac{U}{R}", legende: "$I$ : courant qui traverse le corps (A)<br/>$U$ : tension de contact (V)<br/>$R$ : résistance du corps et des contacts (Ω)<br/>Selon l'INRS, dès 10 mA en alternatif, la main ne peut plus lâcher prise." },
      { tex: "F = p \\times S", legende: "$F$ : force exercée par un fluide sur une paroi (N)<br/>$p$ : pression relative (Pa), avec 1 bar égal à 100 000 Pa<br/>$S$ : surface (m²)" },
      { tex: "T = 480 \\times 2^{-\\frac{L - 80}{3}}", legende: "$T$ : durée d'exposition équivalente à 8 h à 80 dB(A) (min)<br/>$L$ : niveau sonore, en dB(A)<br/>Chaque hausse de 3 dB(A) divise la durée par deux." }
    ],
    method: {
      title: "Préparer une intervention sur un équipement",
      steps: [
        "Lister toutes les énergies présentes : électricité, pression, chaleur, gaz, mouvement, hauteur.",
        "Vérifier que chaque personne a le titre qui correspond à sa tâche.",
        "Séparer l'équipement de chaque source, puis condamner avec un cadenas et une pancarte.",
        "Évacuer l'énergie restante : purger, vidanger, laisser refroidir, bloquer les pièces mobiles.",
        "Vérifier à l'endroit exact du travail, avec un appareil prévu pour cela.",
        "Établir un permis de feu si le travail produit une flamme ou des étincelles."
      ]
    },
    example: {
      statement: "On doit remplacer une vanne sur un réseau d'eau chaude à 4 bar et 70 °C. La pompe du réseau est commandée par un automate.<br/><br/>Décrire la consignation, puis calculer la force que l'eau exercerait sur un tampon de 100 mm de diamètre si le circuit restait sous pression.",
      steps: [
        "Côté électrique : le circuit de la pompe est séparé, condamné, identifié, puis l'absence de tension est vérifiée. Un simple arrêt par l'automate ne protège pas d'un redémarrage.",
        "Côté eau : on ferme les vannes en amont et en aval, on purge le tronçon, puis on condamne les vannes fermées et la purge ouverte.",
        "On vérifie qu'il n'y a plus ni pression, ni écoulement, ni eau brûlante.",
        "Force sur le tampon :$$\\begin{aligned} S &= \\dfrac{\\pi \\times 0{,}1^2}{4} = 0{,}00785\\ \\text{m}^2 \\\\[8pt] F &= 400\\,000 \\times 0{,}00785 \\\\[4pt] F &= 3\\,140\\ \\text{N} \\end{aligned}$$"
      ],
      answer: "Il faut consigner la pompe et le circuit d'eau. Sans purge, l'eau pousserait le tampon avec 3 140 N, comme le poids d'une masse de 320 kg environ."
    },
    piege: "<strong>Croire que « arrêté » veut dire « consigné ».</strong> Un automate, une horloge ou un collègue peut remettre la machine en marche. Une vanne peut fuir.<br/><br/>Une consignation comporte toujours une condamnation, qui empêche la remise en marche, et une vérification, qui prouve l'absence d'énergie.",
    recap: [
      "L'habilitation électrique et l'autorisation de conduite sont délivrées par l'employeur, pour des tâches précises.",
      "Le CACES prouve une compétence. Il ne donne pas à lui seul le droit de conduire.",
      "Pour les fluides frigorigènes : attestation d'aptitude pour la personne, attestation de capacité pour l'entreprise.",
      "Consigner : séparer, condamner, évacuer l'énergie restante, vérifier. En électricité, l'absence de tension se vérifie avant la mise à la terre.",
      "Après un travail à chaud, l'INRS recommande une surveillance de deux heures au moins."
    ]
  },

  quiz: [
    {
      q: "Une technicienne vient de réussir sa formation à la sécurité électrique. Qui lui délivre son habilitation ?",
      options: ["L'organisme de formation", "Son employeur", "L'inspection du travail", "Le client chez qui elle intervient"],
      answer: 1,
      correction: "L'employeur délivre l'habilitation, car il connaît les tâches confiées et les installations. L'organisme de formation donne seulement un avis et une attestation de formation."
    },
    {
      q: "Un chauffagiste habilité BS doit intervenir chez un client. Quelle opération peut-il faire ?",
      options: [
        "Chercher une panne dans une armoire sous tension",
        "Consigner un circuit pour une autre équipe",
        "Créer un nouveau départ dans un tableau électrique",
        "Remplacer une prise à l'identique, hors tension"
      ],
      answer: 3,
      correction: "BS couvre des interventions élémentaires, hors tension, sur un circuit terminal : remplacer une prise ou un interrupteur à l'identique, raccorder un appareil à un circuit en attente. La recherche de panne relève de BR et la consignation pour autrui de BC."
    },
    {
      q: "Pour vérifier l'absence de tension avant de travailler, quel appareil faut-il utiliser ?",
      options: [
        "Un vérificateur d'absence de tension",
        "Un multimètre réglé sur le bon calibre",
        "Un tournevis testeur à voyant lumineux",
        "Une pince ampèremétrique autour du câble"
      ],
      answer: 0,
      correction: "Seul le vérificateur d'absence de tension est conçu pour cela. Un multimètre peut être sur le mauvais calibre ou avoir un fusible coupé et afficher zéro. La pince mesure un courant : un câble sous tension peut n'en transporter aucun."
    },
    {
      q: "On ferme la vanne en amont d'un échangeur à vapeur. Peut-on ouvrir la bride tout de suite ?",
      options: [
        "Oui, car la vapeur ne peut plus entrer dans l'échangeur",
        "Oui, à condition de porter des gants et une visière",
        "Non, il faut aussi isoler, purger, condamner et vérifier",
        "Non, il faut d'abord ouvrir la vanne d'un quart de tour"
      ],
      answer: 2,
      correction: "La vanne peut fuir ou être rouverte, et l'échangeur contient encore de la vapeur et de l'eau brûlante. Il faut isoler toutes les arrivées, purger, condamner puis vérifier. Les EPI ne protègent pas d'un jet de vapeur."
    },
    {
      q: "Un intérimaire possède un CACES en cours de validité pour les nacelles. Que lui manque-t-il pour conduire celle du chantier ?",
      options: [
        "Rien, car le CACES vaut autorisation de conduite",
        "L'autorisation de conduite de l'employeur",
        "Un permis de conduire pour poids lourds",
        "Une habilitation électrique de niveau BR"
      ],
      answer: 1,
      correction: "Le CACES atteste des compétences. L'employeur doit encore délivrer l'autorisation, après avoir vérifié l'attestation médicale et la connaissance des lieux. Considérer le CACES comme un permis est une confusion courante."
    },
    {
      q: "Une entreprise vend et entretient des climatiseurs. Quels titres faut-il pour manipuler le fluide frigorigène ?",
      options: [
        "Une attestation de capacité pour chaque technicien, sans autre titre",
        "Une habilitation électrique BR et un CACES pour le technicien",
        "Une attestation d'aptitude pour l'entreprise et un permis de feu",
        "Une attestation de capacité pour l'entreprise, d'aptitude pour le technicien"
      ],
      answer: 3,
      correction: "La capacité concerne l'entreprise : organisation, outillage, personnel. L'aptitude concerne la personne qui manipule le fluide. Les deux sont nécessaires, et les deux noms sont souvent échangés."
    },
    {
      q: "Une soudure est prévue dans un entrepôt qui ferme à 18 h. Personne ne pourra rester après la fermeture. Selon la recommandation de l'INRS, à quelle heure arrêter la soudure au plus tard ?",
      options: ["À 18 h", "À 17 h 30", "À 16 h", "À 17 h"],
      answer: 2,
      correction: "L'INRS recommande au moins deux heures de surveillance après l'arrêt : 18 h moins 2 h donne 16 h. Un feu peut couver longtemps dans un isolant ou derrière une cloison avant d'être visible."
    },
    {
      q: "Pourquoi condamner un disjoncteur avec un cadenas après l'avoir ouvert ?",
      options: [
        "Pour empêcher une remise sous tension par une autre personne",
        "Pour décharger les condensateurs qui restent dans l'armoire",
        "Pour protéger le disjoncteur contre les courts-circuits",
        "Pour vérifier que le courant ne passe plus dans le câble"
      ],
      answer: 0,
      correction: "La condamnation maintient l'appareil ouvert pendant toute l'intervention. Elle ne prouve pas que le circuit est hors tension : la vérification d'absence de tension reste nécessaire."
    },
    {
      q: "Un compagnon a perdu ses lunettes de protection. Qui paie les nouvelles et veille à ce qu'elles soient portées ?",
      options: [
        "Le compagnon les paie, l'employeur contrôle",
        "L'employeur, dans les deux cas",
        "Le client, car le risque vient de son site",
        "Le compagnon, puis le client les rembourse"
      ],
      answer: 1,
      correction: "Les EPI sont fournis gratuitement par l'employeur, qui assure aussi leur entretien et veille à leur utilisation. Le salarié, lui, a le devoir de les porter."
    }
  ],

  exercices: [
    {
      titre: "Le courant qui traverse le corps",
      source: null,
      generate() {
        const c = pick([
          { t: "Un technicien touche une phase restée sous tension dans le coffret d'une pompe, les pieds sur un sol humide", u: 230 },
          { t: "Un plombier touche la carcasse d'un chauffe-eau en défaut et un tube relié à la terre", u: 230 },
          { t: "Une technicienne touche deux phases dans l'armoire d'un groupe froid", u: 400 }
        ]);
        const R = 50 * rand(24, 50), I = Math.round(c.u / R * 1000);
        return {
          statement: `Pendant une formation, on analyse un accident évité de peu. ${c.t}. La tension de contact est de ${c.u} V. On estime à ${nb(R)} Ω la résistance totale du corps et des contacts.<br/><br/>Le formateur veut comparer le courant à celui qui peut arrêter le cœur : 50 mA pendant une seconde, selon l'INRS.<br/><br/><strong>Quel courant traverserait le corps, en mA, arrondi à l'unité ?</strong>`,
          answer: I, tolerance: 1, unit: 'mA',
          pieges: [c.u / R, R / c.u, c.u * R / 1000],
          hint: "Utilise la loi d'Ohm. Elle donne un courant en ampères : il reste une conversion.",
          solution: [
            `Loi d'Ohm :$$I = \\dfrac{U}{R} = \\dfrac{${c.u}}{${R}} \\approx ${fr(I / 1000, 3)}\\ \\text{A}$$`,
            `Conversion :$$I \\approx ${I}\\ \\text{mA}$$`,
            `Ce courant dépasse 50 mA : il peut provoquer un arrêt du cœur. C'est pourquoi on vérifie l'absence de tension avant de toucher un conducteur.`
          ]
        };
      }
    },
    {
      titre: "La force cachée derrière une bride",
      source: null,
      generate() {
        const c = pick([
          { t: "Une équipe s'apprête à déposer une vanne sur un réseau de chauffage", o: "la bride pleine" },
          { t: "Une équipe s'apprête à ouvrir un circuit d'eau glacée dans un immeuble de bureaux", o: "le tampon" },
          { t: "Une équipe s'apprête à démonter un filtre sur le réseau d'eau d'une usine", o: "le couvercle" }
        ]);
        const D = pick([50, 80, 100, 125, 150]), p = rand(4, 12) / 2;
        const S = parseFloat((Math.PI * (D / 1000) ** 2 / 4).toFixed(5)), F = Math.round(p * 1e5 * S);
        return {
          statement: `${c.t}. Le manomètre indique encore ${nb(p, 1)} bar de pression relative : la purge n'a pas été faite. L'eau appuie sur ${c.o}, sur un disque de ${D} mm de diamètre.<br/><br/>Le chef d'équipe veut montrer le danger avec un calcul.<br/><br/><strong>Quelle force l'eau exerce-t-elle sur ce disque, en newtons, arrondie à l'unité ?</strong>`,
          answer: F, tolerance: parseFloat((0.01 * F).toFixed(1)), unit: 'N',
          pieges: [4 * F, p * S, 1e4 * p * S],
          hint: "Convertis la pression en pascals et le diamètre en mètres. La surface d'un disque se calcule avec le diamètre au carré, divisé par quatre.",
          solution: [
            `Surface du disque :$$S = \\dfrac{\\pi \\times ${fr(D / 1000)}^2}{4} = ${fr(S, 5)}\\ \\text{m}^2$$`,
            `Pression :$$p = ${fr(p, 1)}\\ \\text{bar} = ${p * 1e5}\\ \\text{Pa}$$`,
            `Force :$$F = ${p * 1e5} \\times ${fr(S, 5)} \\approx ${F}\\ \\text{N}$$`,
            `C'est le poids d'une masse d'environ ${Math.round(F / 9.81)} kg. Il faut purger le circuit et vérifier l'absence de pression avant de desserrer.`
          ]
        };
      }
    },
    {
      titre: "Combien de temps dans le bruit ?",
      source: null,
      generate() {
        const c = pick([
          "Un technicien règle un groupe froid dans un local technique fermé",
          "Une compagnonne perce des dalles en béton au perforateur",
          "Un tuyauteur meule des soudures dans un atelier de préfabrication"
        ]);
        const L = rand(83, 95), T = Math.round(480 * Math.pow(2, -(L - 80) / 3));
        return {
          statement: `${c}. Près de l'oreille, le sonomètre indique ${L} dB(A). Le reste de la journée est calme.<br/><br/>Le premier seuil d'action du code du travail correspond à 80 dB(A) pendant 8 h. Chaque hausse de 3 dB(A) divise par deux la durée équivalente.<br/><br/><strong>Au bout de combien de temps atteint-on ce premier seuil, en minutes, arrondi à l'unité ?</strong>`,
          answer: T, tolerance: Math.max(0.6, parseFloat((0.01 * T).toFixed(1))), unit: 'min',
          pieges: [480 * 80 / L, 480 / Math.pow(2, L - 80)],
          hint: "Calcule l'écart avec 80 dB(A), puis cherche combien de fois il contient 3 dB(A). Ce nombre peut être décimal.",
          solution: [
            `Écart avec le seuil :$$${L} - 80 = ${L - 80}\\ \\text{dB(A)}$$`,
            `On part de 8 h, soit 480 min :$$\\begin{aligned} T &= 480 \\times 2^{-\\frac{${L - 80}}{3}} \\\\[4pt] T &\\approx ${T}\\ \\text{min} \\end{aligned}$$`,
            `Dès ce seuil, l'employeur doit agir et mettre des protections auditives à disposition. La priorité reste de réduire le bruit à la source.`
          ]
        };
      }
    },
    {
      titre: "Ne pas surcharger la nacelle",
      source: null,
      generate() {
        const c = pick([
          { t: "Deux compagnons posent des gaines sous le plafond d'un entrepôt", o: "un tronçon de gaine" },
          { t: "Deux techniciens remplacent un aérotherme dans un atelier", o: "le nouvel aérotherme" },
          { t: "Deux compagnons fixent des tubes sous la toiture d'un gymnase", o: "des tubes" }
        ]);
        let M, m1, m2, o, r;
        do { M = pick([230, 250, 300, 350]); m1 = rand(68, 98); m2 = rand(68, 98); o = rand(8, 25); r = M - m1 - m2 - o; } while (r < 20);
        return {
          statement: `${c.t} avec une nacelle. La plaque de la machine indique une charge maximale de ${M} kg, personnes comprises. Les deux personnes pèsent ${m1} kg et ${m2} kg avec leur équipement. Elles emportent ${o} kg d'outils.<br/><br/>Elles veulent aussi monter ${c.o} dans la nacelle, ce que la notice autorise.<br/><br/><strong>Quelle masse peuvent-elles encore charger au maximum, en kg ?</strong>`,
          answer: r, tolerance: 0.5, unit: 'kg',
          pieges: [M - m1 - m2, M - o, M - m1 - o],
          hint: "Tout ce qui se trouve dans la nacelle compte dans la charge maximale.",
          solution: [
            `Masse déjà présente :$$${m1} + ${m2} + ${o} = ${m1 + m2 + o}\\ \\text{kg}$$`,
            `Masse encore disponible :$$${M} - ${m1 + m2 + o} = ${r}\\ \\text{kg}$$`,
            `Au-delà de ${r} kg, il faut monter le matériel avec un autre appareil de levage.`
          ]
        };
      }
    },
    {
      titre: "Qui peut faire quoi ?",
      type: 'libre',
      source: null,
      enonce: "Une entreprise prépare la rénovation d'une chaufferie. Le responsable cherche le symbole d'habilitation utile pour chaque personne :<br/>a. Nora cherche une panne dans l'armoire de régulation et remplace un relais défectueux ;<br/>b. Paul repeint un local réservé aux électriciens, sans toucher au matériel électrique ;<br/>c. Yanis coupe et consigne le circuit d'une pompe pour l'équipe de tuyauteurs ;<br/>d. Emma raccorde un chauffe-eau, hors tension, à un circuit en attente de 20 A protégé contre les courts-circuits.<br/><br/><strong>1. Associe à chacun un symbole parmi B0, BC, BR et BS.<br/>2. Emma peut-elle remplacer Nora ? Justifie.</strong>",
      correction: [
        "<strong>1.</strong> Nora : BR, pour une intervention générale de dépannage.<br/><br/>Paul : B0, car il ne fait aucune opération électrique mais entre dans une zone à risque.<br/><br/>Yanis : BC, car il consigne pour d'autres personnes.<br/><br/>Emma : BS, pour un raccordement élémentaire à un circuit en attente.",
        "<strong>2.</strong> Non. BS ne permet que des opérations élémentaires, hors tension. Chercher une panne dans une armoire peut demander des mesures sous tension. Cela relève de BR."
      ]
    },
    {
      titre: "Souder près d'un faux plafond",
      type: 'libre',
      source: null,
      enonce: "Un tuyauteur doit souder un tube au chalumeau dans le couloir d'un hôtel, près d'un faux plafond et d'un isolant. L'hôtel reste ouvert. Le tuyauteur propose de commencer à 16 h, de finir à 17 h et de repartir aussitôt.<br/><br/><strong>1. Quel document faut-il établir avant de commencer, et pourquoi ?<br/>2. Cite trois mesures à prendre avant ou pendant la soudure.<br/>3. Que penses-tu du départ à 17 h ?</strong>",
      correction: [
        "<strong>1.</strong> Un permis de feu. La flamme et les projections peuvent enflammer les matériaux voisins. Le permis fixe les mesures, le lieu, l'heure et les responsables.",
        "<strong>2.</strong> Plusieurs réponses conviennent :<br/>éloigner ou protéger les matériaux combustibles ;<br/>regarder derrière le faux plafond et dans les locaux voisins ;<br/>garder un extincteur adapté à portée de main ;<br/>placer une personne chargée de surveiller pendant la soudure ;<br/>étudier un raccord sans flamme, par exemple à sertir, ce qui supprime le risque.",
        "<strong>3.</strong> Ce départ est trop rapide. Un feu peut couver dans l'isolant. L'INRS recommande une surveillance d'au moins deux heures après l'arrêt, donc jusqu'à 19 h ici. L'hôtel et l'entreprise doivent décider qui l'assure."
      ]
    }
  ],

  probleme: {
    context: "Dans la chaufferie d'un hôpital, on remplace une pompe de chauffage. Le réseau est à 3 bar de pression relative et à 65 °C. La canalisation a un diamètre intérieur de 80 mm.<br/><br/>Une électricienne de maintenance débranche et rebranche le moteur. Avant cela, un agent de l'hôpital consigne le circuit électrique pour toute l'équipe. Un soudeur modifie ensuite un support en acier dans la chaufferie, avec un poste à souder.<br/><br/>À partir de 17 h 30, plus personne ne peut surveiller le local.",
    tasks: [
      "Donner le symbole d'habilitation de l'agent qui consigne. Dire si un multimètre suffit pour vérifier l'absence de tension.",
      "Décrire la consignation du circuit d'eau, étape par étape.",
      "Calculer la force que l'eau exercerait sur une bride pleine si la purge était oubliée.",
      "Donner l'heure limite pour arrêter la soudure et le document à établir."
    ],
    solutions: [
      "L'agent consigne pour d'autres personnes, en basse tension : il lui faut l'habilitation BC.<br/><br/>Un multimètre ne suffit pas. Il faut un vérificateur d'absence de tension, conçu pour cet usage, et contrôler tous les conducteurs, neutre compris, à l'endroit du travail.",
      "1. Séparer : fermer les vannes en amont et en aval de la pompe.<br/>2. Purger : vider le tronçon, en se protégeant de l'eau à 65 °C.<br/>3. Condamner : bloquer les vannes fermées et la purge ouverte, avec une signalisation.<br/>4. Vérifier : contrôler l'absence de pression, d'écoulement et de chaleur dangereuse.",
      "Surface du disque :$$S = \\dfrac{\\pi \\times 0{,}08^2}{4} = 0{,}00503\\ \\text{m}^2$$Force :$$\\begin{aligned} F &= 300\\,000 \\times 0{,}00503 \\\\[4pt] F &\\approx 1\\,510\\ \\text{N} \\end{aligned}$$C'est le poids d'une masse d'environ 150 kg.",
      "L'INRS recommande au moins deux heures de surveillance. La soudure s'arrête au plus tard à 15 h 30.<br/><br/>Un permis de feu est établi avant le début. Il précise les mesures de protection, la personne qui surveille et l'heure de fin."
    ],
    finalAnswer: "L'agent est habilité BC. Le circuit d'eau est isolé, purgé, condamné et vérifié : sans purge, l'eau pousserait la bride avec environ 1 510 N. La soudure se fait avec un permis de feu et s'arrête au plus tard à 15 h 30."
  }
});
