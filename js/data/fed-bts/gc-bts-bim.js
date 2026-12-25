/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-bim.js
   Génie climatique : maquette numérique, IFC, processus BIM, conflits
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-bim',
  level: 3, subject: 'fed',
  programmes: ['gcb'],
  title: "BIM et maquette numérique",
  subtitle: "Partager une maquette et repérer les conflits avant le chantier",
  keywords: ['BIM', 'Maquette numérique', 'IFC', 'Niveau de développement', 'Convention BIM', 'BCF', 'Détection de conflits'],

  cours: {
    intro: "Le bureau d'études dessine une gaine de ventilation dans un couloir. L'électricien y fait passer ses chemins de câbles, le plombier ses tubes. Sur chaque plan, tout semble correct.<br/><br/>Une fois les trois projets superposés en 3D, la gaine traverse un tube. Corriger la maquette prend quelques minutes. Corriger le même défaut sur le chantier peut prendre des jours.",
    principe: "<strong>Le BIM est une méthode de travail, pas un logiciel.</strong> Les acteurs d'un projet produisent, échangent et mettent à jour des informations autour d'une ou plusieurs maquettes numériques.<br/><br/><strong>La maquette contient des objets, pas seulement des traits.</strong> Une pompe modélisée possède une forme, une position et des propriétés : débit, puissance, référence, réseau auquel elle appartient. Le plan, la coupe et le tableau de quantités sont tirés de la même maquette : si l'objet change, ils peuvent être mis à jour ensemble.<br/><br/><strong>Chaque métier garde sa maquette.</strong> L'architecte, le bureau d'études structure et le bureau d'études fluides travaillent chacun dans leur logiciel. Leurs maquettes sont ensuite réunies dans une <strong>maquette compilée</strong> pour vérifier leur cohérence.<br/><br/><strong>L'IFC permet cet échange.</strong> C'est un format ouvert, défini par la norme ISO 16739-1. Des logiciels de marques différentes peuvent le lire. On l'utilise pour consulter, compiler et contrôler. Pour modifier la maquette, chaque auteur revient à son fichier d'origine.<br/><br/><strong>Trois documents organisent la démarche.</strong><table><tr><th>Document</th><th>Auteur</th><th>Contenu</th></tr><tr><td>Charte BIM</td><td>Maître d'ouvrage</td><td>Ses règles générales, valables pour tous ses projets</td></tr><tr><td>Cahier des charges BIM</td><td>Maître d'ouvrage</td><td>Ses objectifs et ses exigences pour ce projet</td></tr><tr><td>Convention BIM</td><td>Équipe de projet, avec l'accord du maître d'ouvrage</td><td>L'organisation choisie : qui modélise quoi, quand, avec quels formats et quelles règles de nommage</td></tr></table><strong>La maquette se précise avec le projet.</strong> Il est inutile de dessiner chaque boulon à l'esquisse. On utilise souvent une échelle d'origine américaine, les niveaux de développement, ou LOD.<table><tr><th>Niveau</th><th>Exemple : une centrale de traitement d'air</th></tr><tr><td>LOD 100</td><td>Présence signalée, sans forme précise</td></tr><tr><td>LOD 200</td><td>Volume générique, dimensions et position approchées</td></tr><tr><td>LOD 300</td><td>Dimensions et position définies pour le projet</td></tr><tr><td>LOD 350</td><td>Raccordements, supports et espace nécessaire aux autres lots</td></tr><tr><td>LOD 400</td><td>Détails utiles à la fabrication et à la pose</td></tr><tr><td>LOD 500</td><td>Objet vérifié tel qu'il a été construit</td></tr></table>Le contenu exact de chaque niveau est fixé par la convention du projet. En Europe, la norme NF EN ISO 7817-1, publiée en 2024, parle plutôt de <strong>niveau du besoin d'information</strong> : on précise, pour chaque usage, la géométrie, les données et les documents attendus.",
    diagrams: [
      {
        title: "Des maquettes métiers à la maquette compilée",
        svg: `
        <svg viewBox="0 0 360 292" role="img" aria-labelledby="bi-t1 bi-d1">
          <title id="bi-t1">Échange des maquettes métiers autour d'une maquette compilée</title>
          <desc id="bi-d1">Les maquettes de l'architecte, de la structure et des fluides sont exportées au format IFC. Elles sont réunies dans une maquette compilée, qui sert à détecter les conflits. Les remarques reviennent aux auteurs, qui corrigent leur propre maquette.</desc>
          <rect class="trait-doux" x="8" y="8" width="96" height="40"/>
          <rect class="trait-doux" x="120" y="8" width="96" height="40"/>
          <rect class="trait-doux" x="232" y="8" width="96" height="40"/>
          <text class="texte" x="56" y="33" text-anchor="middle" font-size="13">Architecture</text>
          <text class="texte" x="168" y="33" text-anchor="middle" font-size="13">Structure</text>
          <text class="texte" x="280" y="33" text-anchor="middle" font-size="13">Fluides</text>
          <path class="trait" d="M90 48V102M176 48V102M262 48V102M85.500 95L90 103L94.500 95M171.500 95L176 103L180.500 95M257.500 95L262 103L266.500 95"/>
          <text class="texte-doux" x="184" y="80" font-size="13">export IFC</text>
          <rect class="trait" x="60" y="104" width="232" height="46"/>
          <text class="accent" x="176" y="124" text-anchor="middle" font-size="13">Maquette compilée</text>
          <text class="texte" x="176" y="141" text-anchor="middle" font-size="13">consultation et contrôle</text>
          <path class="trait" d="M176 150V188M171.500 181L176 189L180.500 181"/>
          <rect class="trait" x="60" y="190" width="232" height="34"/>
          <text class="texte" x="176" y="212" text-anchor="middle" font-size="13">Conflits triés en revue BIM</text>
          <path class="pointille" d="M292 207H350V28H336"/>
          <path class="trait-doux" d="M337 23.500L329 28L337 32.500"/>
          <text class="texte-doux" x="348" y="246" text-anchor="end" font-size="13">En pointillés : retour des remarques.</text>
          <text class="texte-doux" x="348" y="266" text-anchor="end" font-size="13">Chaque auteur corrige sa propre maquette.</text>
        </svg>`,
        caption: "On ne corrige pas la maquette compilée. Chaque métier corrige son fichier, puis exporte une nouvelle version."
      },
      {
        title: "Espace libre entre deux réseaux",
        svg: `
        <svg viewBox="0 0 360 212" role="img" aria-labelledby="bi-t2 bi-d2">
          <title id="bi-t2">Coupe sur un conduit et un tube isolé superposés</title>
          <desc id="bi-d2">Le conduit est au-dessus du tube isolé. La différence d'altitude se mesure entre les axes. L'espace libre se mesure entre les surfaces extérieures, isolant compris.</desc>
          <circle class="trait" cx="96" cy="54" r="42"/>
          <circle class="trait" cx="96" cy="166" r="18"/>
          <circle class="pointille" cx="96" cy="166" r="30"/>
          <path class="axe" d="M86 54H106M96 44V64M88 166H104M96 158V174"/>
          <path class="axe" d="M106 54H196M126 166H196M190 56V164M186 63L190 55L194 63M186 157L190 165L194 157"/>
          <path class="trait" d="M96 98V134M92 104L96 97L100 104M92 128L96 135L100 128"/>
          <text class="texte" x="204" y="106" font-size="13">différence d'altitude</text>
          <text class="texte" x="204" y="123" font-size="13">entre les axes</text>
          <text class="accent" x="8" y="120" font-size="13">espace libre</text>
          <text class="texte" x="146" y="24" font-size="13">conduit d'air</text>
          <text class="texte" x="140" y="196" font-size="13">tube et son isolant (pointillés)</text>
        </svg>`,
        caption: "L'espace libre se compte entre les surfaces extérieures. L'isolant fait partie de l'encombrement."
      }
    ],
    definitions: [
      { term: "BIM", def: "De l'anglais Building Information Modeling. Méthode de travail collaborative autour des informations numériques d'un ouvrage, de sa conception à son exploitation." },
      { term: "Maquette numérique", def: "Représentation en trois dimensions d'un ouvrage, composée d'objets qui portent des informations techniques." },
      { term: "IFC", def: "Industry Foundation Classes. Format ouvert et neutre pour échanger des maquettes entre logiciels différents." },
      { term: "BCF", def: "BIM Collaboration Format. Fichier qui transmet une remarque : un texte, un point de vue 3D et les objets concernés, sans renvoyer toute la maquette." },
      { term: "Convention BIM", def: "Document qui décrit l'organisation du projet : rôles, formats, échanges, niveaux de détail, règles de nommage et de contrôle." },
      { term: "BIM manager", def: "Personne qui organise la démarche sur le projet, suit la convention, compile les maquettes et anime les revues. Chaque métier reste responsable de sa conception." },
      { term: "Conflit", def: "Incompatibilité entre deux objets : ils se traversent, ou l'espace laissé pour poser, isoler ou entretenir est trop faible." }
    ],
    formulas: [
      { tex: 'e = |z_1 - z_2| - \\dfrac{D_1 + D_2}{2}', legende: "Deux réseaux horizontaux ronds qui se croisent l'un au-dessus de l'autre<br/>$e$ : espace libre entre les surfaces (mm) ; une valeur négative signale un chevauchement<br/>$z_1$, $z_2$ : altitudes des axes (mm)<br/>$D_1$, $D_2$ : diamètres extérieurs, isolant compris (mm)" },
      { tex: 'D = D_{\\text{ext}} + 2\\,e_{\\text{iso}}', legende: "$D$ : diamètre avec l'isolant (mm)<br/>$D_{\\text{ext}}$ : diamètre extérieur du tube ou du conduit (mm)<br/>$e_{\\text{iso}}$ : épaisseur de l'isolant (mm)" },
      { tex: 'N = \\dfrac{n\\,(n - 1)}{2}', legende: "$N$ : nombre de comparaisons pour confronter toutes les maquettes deux à deux<br/>$n$ : nombre de maquettes métiers" }
    ],
    method: {
      title: "Mener une détection de conflits",
      steps: [
        "Vérifier que toutes les maquettes ont la même origine, la même orientation, les mêmes unités et la bonne version.",
        "Compiler les maquettes et choisir les couples utiles, par exemple ventilation et structure.",
        "Fixer une tolérance et les espaces à laisser pour l'isolant, la pose et l'entretien.",
        "Lancer la détection, puis trier : regrouper les doublons et écarter les cas sans conséquence.",
        "Attribuer chaque conflit réel à un responsable, avec une date.",
        "Faire corriger la maquette du métier concerné, compiler de nouveau et vérifier."
      ]
    },
    example: {
      statement: "Un conduit de 315 mm de diamètre extérieur, sans isolant, a son axe à 2 900 mm du sol. Un tube d'eau glacée de 60 mm, avec 30 mm d'isolant, passe dessous. Son axe est à 2 660 mm. La convention demande au moins 50 mm d'espace libre.<br/><br/>Le croisement est-il acceptable ?",
      steps: [
        "Diamètre du tube avec son isolant :$$D_2 = 60 + 2 \\times 30 = 120\\ \\text{mm}$$",
        "Différence d'altitude entre les axes :$$2900 - 2660 = 240\\ \\text{mm}$$",
        "Espace libre :$$\\begin{aligned} e &= 240 - \\dfrac{315 + 120}{2} \\\\[8pt] e &= 240 - 217{,}5 = 22{,}5\\ \\text{mm} \\end{aligned}$$"
      ],
      answer: "Les deux objets ne se touchent pas, mais il reste 22,5 mm au lieu de 50 mm. C'est un conflit de dégagement : il faut, par exemple, descendre le tube d'au moins 27,5 mm."
    },
    piege: "<strong>Croire qu'une maquette sans collision est une maquette juste.</strong> La détection compare des volumes. Elle ne voit pas un isolant qui n'a pas été modélisé, un filtre impossible à démonter ou un débit mal calculé.<br/><br/>Elle aide le travail de synthèse, mais ne le remplace pas. Il faut demander des espaces de dégagement et relire la maquette avec un regard de technicien.",
    recap: [
      "Le BIM est une méthode de collaboration ; la maquette numérique en est le support.",
      "Un objet de la maquette porte une forme et des informations.",
      "L'IFC échange les maquettes. Le BCF échange les remarques.",
      "La convention BIM fixe qui modélise quoi, à quel moment et avec quel niveau de détail.",
      "Un conflit se corrige dans la maquette du métier concerné, puis on contrôle de nouveau."
    ]
  },

  quiz: [
    {
      q: "Une entreprise achète un logiciel de dessin 3D et affirme « faire du BIM ». Que manque-t-il pour que ce soit exact ?",
      options: [
        "Un ordinateur plus puissant pour la 3D",
        "Des échanges d'informations organisés entre acteurs",
        "Des images réalistes à montrer au client",
        "Une imprimante 3D pour fabriquer les pièces"
      ],
      answer: 1,
      correction: "Le BIM est une méthode de travail collaborative. Un logiciel 3D est un outil utile, mais sans informations partagées et sans règles d'échange, on obtient seulement un dessin en volume."
    },
    {
      q: "L'architecte et le bureau d'études fluides utilisent des logiciels de marques différentes. Quel format est prévu pour échanger leurs maquettes ?",
      options: ["Le PDF", "Le JPEG", "Le BCF", "L'IFC"],
      answer: 3,
      correction: "L'IFC est un format ouvert qui transporte les objets, leur géométrie et leurs propriétés. Le BCF transporte des remarques, pas la maquette. Un PDF montre un plan, sans objets exploitables."
    },
    {
      q: "Pendant une revue, le BIM manager veut signaler à l'électricien un chemin de câbles mal placé, sans renvoyer toute la maquette. Quel format convient ?",
      options: ["Le BCF", "L'IFC", "Le CCTP", "Le DOE"],
      answer: 0,
      correction: "Le BCF contient la remarque, un point de vue et les objets concernés. L'IFC renverrait toute la maquette. Le CCTP et le DOE sont des documents du marché, pas des formats d'échange."
    },
    {
      q: "Quel document précise qui modélise les réseaux d'un projet et à quel moment les maquettes sont échangées ?",
      options: ["La charte BIM", "Le schéma de principe", "La convention BIM", "Le plan de récolement"],
      answer: 2,
      correction: "La convention BIM décrit l'organisation retenue pour ce projet. La charte BIM, plus générale, donne les règles d'un maître d'ouvrage pour tous ses projets."
    },
    {
      q: "Un conduit de 200 mm a son axe à 2 800 mm. Un tube de 100 mm, isolant compris, a son axe à 2 600 mm. Quel est l'espace libre entre eux ?",
      options: ["0 mm", "50 mm", "100 mm", "200 mm"],
      answer: 1,
      correction: "On retire les deux rayons à la distance entre les axes :$$200 - \\dfrac{200 + 100}{2} = 50\\ \\text{mm}$$200 mm est la distance entre les axes. Avec 100 mm, on a oublié de retirer le rayon du tube et on n'a compté que celui du conduit."
    },
    {
      q: "La détection signale qu'une gaine traverse une poutre. Où faut-il faire la correction ?",
      options: [
        "Dans la maquette compilée, puis l'envoyer à tous",
        "Dans le fichier IFC reçu, avec un éditeur de texte",
        "Sur le plan imprimé remis à l'équipe de pose",
        "Dans la maquette du métier qui doit changer"
      ],
      answer: 3,
      correction: "Chaque métier est responsable de sa maquette d'origine. Il corrige, puis exporte une nouvelle version. Une correction faite seulement dans la maquette compilée disparaîtrait à la mise à jour suivante."
    },
    {
      q: "La détection ne trouve aucune collision autour d'une centrale de traitement d'air. Le mur est à 20 cm de la porte des filtres. Que faut-il conclure ?",
      options: [
        "Il manque un espace de dégagement pour l'entretien",
        "L'installation est validée, car rien ne se touche",
        "Le logiciel a confondu la centrale et le mur",
        "La maquette doit repasser au niveau de l'esquisse"
      ],
      answer: 0,
      correction: "Les volumes ne se traversent pas, mais les filtres ne pourront pas être retirés. Il faut modéliser une zone d'accès autour de l'appareil et la contrôler comme un objet."
    },
    {
      q: "À l'esquisse, un bureau d'études modélise chaque boulon des supports de gaine. Pourquoi est-ce un mauvais choix ?",
      options: [
        "Les supports ne font jamais partie d'une maquette",
        "Le format IFC n'accepte pas les petits objets",
        "Ces détails changeront avant d'avoir servi",
        "Les boulons doivent être modélisés par l'architecte"
      ],
      answer: 2,
      correction: "À l'esquisse, les tracés et les dimensions ne sont pas fixés. Ce travail serait à refaire. Les supports deviennent utiles plus tard, pour la coordination et la pose."
    },
    {
      q: "Un projet réunit 5 maquettes métiers. Combien de comparaisons faut-il pour les confronter toutes deux à deux ?",
      options: ["5", "10", "20", "25"],
      answer: 1,
      correction: "On applique :$$N = \\dfrac{5 \\times (5 - 1)}{2} = 10$$Le résultat 20 compte chaque couple deux fois : comparer A avec B ou B avec A donne la même information."
    }
  ],

  exercices: [
    {
      titre: "Calculer un espace libre",
      source: null,
      generate() {
        const m = v => fr(v, 0).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
        const p = pick([
          { t: "le couloir d'un hôpital", a: "un conduit de soufflage", b: "un tube d'eau glacée", D: [250, 315, 355, 400], d: [60, 76, 89], e: [30, 40] },
          { t: "la chaufferie d'un collège", a: "un collecteur de départ", b: "un tube d'eau chaude", D: [114, 140, 168], d: [48, 60, 76], e: [30, 40, 50] },
          { t: "les bureaux d'un centre logistique", a: "un conduit de reprise", b: "un tube d'évacuation isolé", D: [200, 250, 315], d: [40, 50, 63], e: [13, 19, 25] }
        ]);
        const D = pick(p.D), d = pick(p.d), e = pick(p.e), z1 = 10 * rand(275, 310);
        const d2 = d + 2 * e, but = rand(20, 110);
        const dz = 10 * Math.ceil(((D + d2) / 2 + but) / 10), z2 = z1 - dz;
        const a = parseFloat((dz - (D + d2) / 2).toFixed(1));
        return {
          statement: `Dans la maquette compilée, deux réseaux se croisent dans ${p.t}. En haut, ${p.a} de ${D} mm de diamètre extérieur, isolant compris, a son axe à ${nb(z1)} mm du sol. En dessous passe ${p.b} de ${d} mm de diamètre extérieur, entouré de ${e} mm d'isolant. Son axe est à ${nb(z2)} mm du sol.<br/><br/>La projeteuse a oublié de modéliser l'isolant du tube. Elle vérifie donc l'écart à la main. La convention BIM demande au moins 50 mm.<br/><br/><strong>Quel est l'espace libre réel entre les deux réseaux, en mm, arrondi au dixième ?</strong>`,
          answer: a, tolerance: 0.6, unit: 'mm',
          pieges: [a + e, a + 2 * e, dz].filter(q => Math.abs(q - a) > 1),
          hint: "L'espace libre se mesure entre les surfaces extérieures. Retire à la distance entre les axes le rayon de chaque réseau, isolant compris.",
          solution: [
            `Diamètre du tube avec son isolant :$$${d} + 2 \\times ${e} = ${d2}\\ \\text{mm}$$`,
            `Distance verticale entre les axes :$$${m(z1)} - ${m(z2)} = ${dz}\\ \\text{mm}$$`,
            `Espace libre :$$e = ${dz} - \\dfrac{${D} + ${d2}}{2} = ${fr(a, 1)}\\ \\text{mm}$$`,
            a >= 50 ? "L'écart respecte les 50 mm demandés." : "L'écart est inférieur aux 50 mm demandés : ce conflit de dégagement doit être corrigé."
          ]
        };
      }
    },
    {
      titre: "Corriger une quantité extraite",
      source: null,
      generate() {
        const p = pick([
          { t: "la ventilation d'une médiathèque", o: "de conduit circulaire", h: "les descentes vers les bouches", L: [80, 180] },
          { t: "le chauffage d'un gymnase", o: "de tube acier", h: "les montées vers les aérothermes", L: [60, 140] },
          { t: "la climatisation d'un plateau de bureaux", o: "de tube cuivre", h: "les raccordements des cassettes", L: [90, 220] }
        ]);
        const L = rand(p.L[0] * 10, p.L[1] * 10) / 10, dbl = rand(60, 180) / 10, n = rand(6, 18), u = pick([0.8, 1.2, 1.5, 2.5]), ch = pick([5, 8, 10]);
        const reel = parseFloat((L - dbl + n * u).toFixed(1));
        const a = parseFloat((reel * (1 + ch / 100)).toFixed(1));
        return {
          statement: `Léo extrait les quantités de la maquette pour ${p.t}. Le tableau annonce ${nb(L, 1)} m ${p.o}. En contrôlant la maquette, il découvre deux défauts : un tronçon de ${nb(dbl, 1)} m a été modélisé deux fois au même endroit, et ${p.h} ne figurent pas dans la maquette.<br/><br/>Il en manque ${n}, soit ${n} longueurs de ${nb(u, 1)} m. Pour la commande, l'entreprise ajoute ${ch} % de chutes à la longueur corrigée.<br/><br/><strong>Quelle longueur ${p.o} faut-il commander, en mètres, arrondie au dixième ?</strong>`,
          answer: a, tolerance: 0.2, unit: 'm',
          pieges: [L * (1 + ch / 100), reel, (L - 2 * dbl + n * u) * (1 + ch / 100), (L + n * u) * (1 + ch / 100)].filter(q => Math.abs(q - a) > 0.4),
          hint: "Un tronçon modélisé deux fois existe bien une fois : on ne retire qu'un exemplaire. Ajoute ensuite les tronçons absents, puis les chutes.",
          solution: [
            `Longueur sans le doublon :$$${fr(L, 1)} - ${fr(dbl, 1)} = ${fr(L - dbl, 1)}\\ \\text{m}$$`,
            `Tronçons absents de la maquette :$$${n} \\times ${fr(u, 1)} = ${fr(n * u, 1)}\\ \\text{m}$$`,
            `Longueur corrigée :$$${fr(L - dbl, 1)} + ${fr(n * u, 1)} = ${fr(reel, 1)}\\ \\text{m}$$`,
            `Avec les chutes :$$${fr(reel, 1)} \\times ${fr(1 + ch / 100, 2)} = ${fr(a, 1)}\\ \\text{m}$$`,
            "La maquette donne vite une quantité, mais elle ne compte que ce qui a été modélisé."
          ]
        };
      }
    },
    {
      titre: "Suivre la résolution des conflits",
      source: null,
      generate() {
        const p = pick([
          { t: "un lycée", c: "la ventilation et la structure" },
          { t: "une clinique", c: "la plomberie et le chauffage" },
          { t: "un hôtel", c: "la climatisation et l'électricité" }
        ]);
        const brut = rand(120, 260), dou = rand(30, 70), N = brut - dou;
        const nv = rand(4, 15), anc = rand(Math.round(0.15 * N), Math.round(0.45 * N)), rest = anc + nv;
        const a = parseFloat(((N - anc) / N * 100).toFixed(1));
        return {
          statement: `Pour la construction d'${p.t}, le BIM manager compare ${p.c}. La première détection affiche ${brut} conflits, dont ${dou} doublons qu'il supprime.<br/><br/>Deux semaines plus tard, les métiers ont corrigé leurs maquettes. La nouvelle détection affiche ${rest} conflits, sans doublon. Parmi eux, ${nv} sont nouveaux : ils viennent des modifications.<br/><br/><strong>Quel pourcentage des conflits réels de la première revue a été résolu, arrondi au dixième ?</strong>`,
          answer: a, tolerance: 0.2, unit: '%',
          pieges: [(N - rest) / N * 100, (brut - rest) / brut * 100, anc / N * 100].filter(q => Math.abs(q - a) > 0.4),
          hint: "Retire les doublons du premier total. Dans la seconde détection, seuls les conflits déjà connus comptent comme non résolus.",
          solution: [
            `Conflits réels de la première revue :$$${brut} - ${dou} = ${N}$$`,
            `Anciens conflits encore présents :$$${rest} - ${nv} = ${anc}$$`,
            `Conflits résolus :$$${N} - ${anc} = ${N - anc}$$`,
            `Taux de résolution :$$\\dfrac{${N - anc}}{${N}} \\times 100 = ${fr(a, 1)}\\ \\%$$`,
            "Les nouveaux conflits montrent pourquoi il faut relancer la détection après chaque correction."
          ]
        };
      }
    },
    {
      titre: "Choisir le bon document et le bon format",
      type: 'libre',
      source: null,
      enonce: "Une région construit un lycée avec une démarche BIM. Quatre demandes arrivent le même jour au bureau d'études fluides.<br/><br/>A. L'architecte veut superposer la maquette des réseaux à la sienne, dans un autre logiciel.<br/>B. Le BIM manager signale qu'une vanne est inaccessible et veut montrer l'endroit exact.<br/>C. Un nouveau projeteur demande comment nommer les fichiers et quand les déposer.<br/>D. La région veut une maquette utilisable par son service de maintenance.<br/><br/><strong>1. Indique le format ou le document adapté aux demandes A, B et C.<br/>2. Pour la demande D, cite quatre informations utiles à associer à un circulateur.<br/>3. Où la région aurait-elle dû exprimer ce besoin, et à quel moment ?</strong>",
      correction: [
        "<strong>1.</strong> A : un export IFC de la maquette des réseaux. B : une remarque au format BCF, avec un point de vue et l'objet concerné. C : la convention BIM du projet.",
        "<strong>2.</strong> Par exemple : la marque et la référence, le débit et la hauteur manométrique, la date de mise en service, la notice, la date de fin de garantie, la fréquence d'entretien. Les dimensions seules ne suffisent pas à un service de maintenance.",
        "<strong>3.</strong> Dans son cahier des charges BIM, avant de choisir l'équipe de conception. Chacun peut alors prévoir les données à saisir. Les réunir à la fin du chantier coûte plus de temps et laisse des oublis."
      ]
    },
    {
      titre: "Donner le bon niveau de détail",
      type: 'libre',
      source: null,
      enonce: "La convention BIM d'un projet utilise les niveaux LOD 200, 300, 350 et 500. Le bureau d'études doit modéliser une centrale de traitement d'air dans un local technique.<br/><br/>Le fabricant propose un objet 3D très détaillé, avec toutes les vis, qui pèse 180 Mo. La maquette des réseaux pèse 240 Mo et la convention limite chaque fichier à 500 Mo. Le projet compte trois centrales identiques. On suppose que chaque copie ajoute la totalité de son poids.<br/><br/><strong>1. Associe un niveau à chaque situation : réserver la place dans le local à l'avant-projet ; coordonner les raccordements avec les autres lots ; remettre la maquette conforme à l'ouvrage construit.<br/>2. Calcule le poids du fichier avec trois objets du fabricant et conclus.<br/>3. Que proposes-tu pour garder les informations utiles ?</strong>",
      correction: [
        "<strong>1.</strong> Réserver la place : LOD 200, avec un volume générique. Coordonner les raccordements : LOD 350, avec les piquages, les supports et les espaces d'accès. Maquette conforme à l'ouvrage : LOD 500, après vérification sur place.",
        "<strong>2.</strong> Poids du fichier :$$240 + 3 \\times 180 = 780\\ \\text{Mo}$$La limite de 500 Mo est dépassée.",
        "<strong>3.</strong> Utiliser un objet simplifié : dimensions extérieures exactes, position des piquages, zone d'accès aux filtres et propriétés techniques. La notice détaillée est liée à l'objet. Les vis n'aident ni la coordination ni la maintenance."
      ]
    },
    {
      titre: "Décider en revue BIM",
      type: 'libre',
      source: null,
      enonce: "Une revue BIM examine trois points dans les bureaux d'une mairie.<br/><br/>Point 1 : un conduit de 400 mm traverse une poutre en béton sur 120 mm de hauteur.<br/>Point 2 : un tube isolé pénètre de 2 mm dans une cloison légère, à l'endroit prévu pour son passage.<br/>Point 3 : une vanne de réglage se trouve à 5 cm au-dessus d'un chemin de câbles, dans un faux plafond sans trappe.<br/><br/><strong>1. Classe chaque point : conflit entre volumes, conflit de dégagement ou cas sans conséquence.<br/>2. Propose une action et un responsable pour chaque point.<br/>3. Le conduit pourrait descendre sous la poutre. Avec 30 mm d'espace entre les deux, de combien faut-il l'abaisser ?</strong>",
      correction: [
        "<strong>1.</strong> Point 1 : conflit entre volumes. Point 2 : cas sans conséquence, car le passage est prévu ; on vérifie seulement la réservation. Point 3 : conflit de dégagement, car la vanne ne peut pas être manœuvrée ni entretenue.",
        "<strong>2.</strong> Point 1 : le bureau d'études fluides change le tracé ou la forme du conduit. Percer la poutre n'est possible qu'avec l'accord du bureau d'études structure. Point 2 : le BIM manager classe le point, avec un commentaire. Point 3 : le bureau d'études fluides déplace la vanne, et l'architecte prévoit une trappe.",
        "<strong>3.</strong> Le conduit doit sortir de la poutre, puis laisser l'espace demandé :$$120 + 30 = 150\\ \\text{mm}$$Il faut ensuite vérifier que le faux plafond permet cet abaissement et relancer la détection."
      ]
    }
  ],

  probleme: {
    context: "Un bureau d'études coordonne les réseaux d'une crèche avec une démarche BIM. Quatre maquettes sont échangées : architecture, structure, fluides et électricité.<br/><br/>Dans le couloir, un conduit d'air de 250 mm de diamètre extérieur, avec 25 mm d'isolant, a son axe à 2 820 mm du sol. Un tube d'eau chaude de 42 mm, avec 30 mm d'isolant, le croise par-dessous. Son axe est à 2 620 mm. La convention demande 50 mm d'espace libre. Le dessus du faux plafond est à 2 500 mm.<br/><br/>La première détection donne 96 conflits réels. À la revue suivante, il en reste 30, dont 6 nouveaux.",
    tasks: [
      "Calculer le nombre de comparaisons entre maquettes prises deux à deux.",
      "Calculer l'espace libre entre le conduit et le tube, puis conclure.",
      "Déterminer l'altitude maximale de l'axe du tube pour respecter les 50 mm, puis vérifier l'espace au-dessus du faux plafond.",
      "Calculer le pourcentage de conflits résolus entre les deux revues.",
      "Expliquer comment transmettre la correction : qui modifie quoi, avec quel format, et quel contrôle suit."
    ],
    solutions: [
      "Avec 4 maquettes :$$N = \\dfrac{4 \\times (4 - 1)}{2} = 6$$Six comparaisons suffisent. Certaines sont moins utiles que d'autres, et la convention peut fixer des priorités.",
      "Diamètres avec isolant :$$\\begin{aligned} D_1 &= 250 + 2 \\times 25 = 300\\ \\text{mm} \\\\[4pt] D_2 &= 42 + 2 \\times 30 = 102\\ \\text{mm} \\end{aligned}$$Espace libre :$$\\begin{aligned} e &= 2820 - 2620 - \\dfrac{300 + 102}{2} \\\\[8pt] e &= 200 - 201 = -1\\ \\text{mm} \\end{aligned}$$La valeur est négative : les isolants se chevauchent de 1 mm. Le croisement n'est pas acceptable.",
      "Distance nécessaire entre les axes :$$201 + 50 = 251\\ \\text{mm}$$Altitude maximale de l'axe du tube :$$2820 - 251 = 2569\\ \\text{mm}$$Le bas de l'isolant se trouve à 2569 − 51 = 2 518 mm. Il reste 18 mm au-dessus du faux plafond : le passage est possible, mais très juste. Il faut vérifier la place de l'ossature et des supports.",
      "Anciens conflits encore présents : 30 − 6 = 24. Conflits résolus : 96 − 24 = 72.$$\\dfrac{72}{96} \\times 100 = 75\\ \\%$$",
      "Le BIM manager envoie la remarque au format BCF, avec un point de vue sur le croisement. Le bureau d'études fluides abaisse le tube dans sa propre maquette, puis exporte un nouveau fichier IFC.<br/><br/>Les maquettes sont compilées de nouveau et la détection est relancée. Le conflit est fermé seulement si l'espace de 50 mm est obtenu sans créer de nouveau problème."
    ],
    finalAnswer: "Six comparaisons sont possibles. Le tube et le conduit se chevauchent de 1 mm : l'axe du tube doit descendre à 2 569 mm au plus, ce qui laisse 18 mm au-dessus du faux plafond. 75 % des premiers conflits sont résolus. La correction se fait dans la maquette des fluides, puis elle est contrôlée après un nouvel export IFC."
  }
});
