/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-securite-chimique.js
   Physique-chimie : sécurité chimique et étiquetage
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-securite-chimique',
  level: 3, subject: 'physique',
  programmes: ['gcb'],
  title: 'Sécurité chimique et étiquetage',
  subtitle: 'Pictogrammes, mentions de danger, fiche de données de sécurité, mélanges et stockage',
  keywords: ['Règlement CLP', 'Pictogrammes', 'Mentions de danger', 'Fiche de données de sécurité', 'Dilution', 'Stockage'],

  cours: {
    intro: 'Détartrer un échangeur, rincer une batterie, remplir un réseau d\'eau glycolée, recharger un circuit de propane : le technicien du génie climatique manipule des produits chimiques toute l\'année.<br/><br/>Les informations dont il a besoin sont sur l\'emballage et dans la fiche du fournisseur. Encore faut-il savoir les lire avant d\'ouvrir le bidon.',
    principe: 'En Europe, le règlement CLP fixe la façon de classer, d\'étiqueter et d\'emballer les produits chimiques. Les mêmes symboles servent donc dans tous les pays de l\'Union.<br/><br/>L\'étiquette donne le nom du produit et du fournisseur, un ou plusieurs <strong>pictogrammes</strong>, un <strong>mot d\'avertissement</strong> (« Danger » ou « Attention »), des <strong>mentions de danger</strong> (code H) et des <strong>conseils de prudence</strong> (code P).<br/><br/>La <strong>fiche de données de sécurité</strong>, ou FDS, est beaucoup plus complète. Le fournisseur la remet à l\'utilisateur professionnel d\'un produit dangereux. Elle compte toujours 16 rubriques, dans le même ordre.<br/><br/><strong>Danger et risque.</strong> Le danger est une propriété du produit. Le risque dépend aussi de l\'exposition : quantité, durée, aération, protections. On réduit le risque en remplaçant le produit, en aérant, puis en protégeant la personne.',
    diagram: {
      title: 'Les neuf pictogrammes de danger',
      svg: `
        <svg viewBox="0 0 360 436" role="img" aria-labelledby="sc-t sc-d">
          <title id="sc-t">Les neuf pictogrammes de danger du règlement CLP</title>
          <desc id="sc-d">Neuf losanges simplifiés. Bombe qui explose : explosif. Flamme : inflammable. Flamme sur un cercle : comburant. Bouteille : gaz sous pression. Liquide versé sur une surface et sur une main : corrosif. Tête de mort : toxicité aiguë. Point d'exclamation : nocif ou irritant. Buste avec une étoile : danger grave pour la santé. Arbre et poisson : danger pour l'environnement.</desc>
          <g transform="translate(60 48)"><path class="chaud" d="M0 -42L42 0L0 42L-42 0Z"/><circle class="trait" cx="-3" cy="7" r="8"/><path class="trait" d="M3 1L8 -5M-3 -7V-18M-11 -3L-19 -9M11 6H22M9 -9L15 -16M13 -4L21 -7M3 -10L5 -19M-9 -8L-12 -15M10 13L16 16"/></g>
          <text class="accent" x="60" y="109" font-size="13" text-anchor="middle">SGH01</text>
          <text class="texte" x="60" y="127" font-size="13" text-anchor="middle">Explosif</text>
          <g transform="translate(180 48)"><path class="chaud" d="M0 -42L42 0L0 42L-42 0Z"/><path class="trait" d="M1 -22C4 -11 13 -5 13 5C13 12 7 16 0 16C-7 16 -13 12 -13 5C-13 0 -9 -4 -8 -10C-6 -6 -4 -5 -3 -6C-2 -11 -2 -17 1 -22ZM-13 21H13"/></g>
          <text class="accent" x="180" y="109" font-size="13" text-anchor="middle">SGH02</text>
          <text class="texte" x="180" y="127" font-size="13" text-anchor="middle">Inflammable</text>
          <g transform="translate(300 48)"><path class="chaud" d="M0 -42L42 0L0 42L-42 0Z"/><circle class="trait" cx="0" cy="10" r="8"/><path class="trait" d="M1 -25C3 -18 9 -14 9 -7C9 -3 7 -1 5 0M-5 0C-8 -2 -9 -4 -9 -7C-9 -10 -6 -13 -5 -17C-4 -14 -3 -14 -2 -15C-1 -18 -1 -22 1 -25M-10 23H10"/></g>
          <text class="accent" x="300" y="109" font-size="13" text-anchor="middle">SGH03</text>
          <text class="texte" x="300" y="127" font-size="13" text-anchor="middle">Comburant</text>
          <g transform="translate(60 192)"><path class="chaud" d="M0 -42L42 0L0 42L-42 0Z"/><rect class="trait" x="-20" y="-7" width="30" height="14" rx="6"/><path class="trait" d="M10 0H18M18 -5V5"/></g>
          <text class="accent" x="60" y="253" font-size="13" text-anchor="middle">SGH04</text>
          <text class="texte" x="60" y="271" font-size="13" text-anchor="middle">Gaz sous pression</text>
          <g transform="translate(180 192)"><path class="chaud" d="M0 -42L42 0L0 42L-42 0Z"/><path class="trait" d="M-24 -9L-9 -14L-7 -9L-22 -4ZM24 -9L9 -14L7 -9L22 -4ZM-6 -4V1M6 -4V1M-20 11H-10L-6 6L-3 11H0V17H-20ZM4 11C8 6 12 8 20 11V17H4"/></g>
          <text class="accent" x="180" y="253" font-size="13" text-anchor="middle">SGH05</text>
          <text class="texte" x="180" y="271" font-size="13" text-anchor="middle">Corrosif</text>
          <g transform="translate(300 192)"><path class="chaud" d="M0 -42L42 0L0 42L-42 0Z"/><circle class="trait" cx="0" cy="-9" r="10"/><circle class="trait" cx="-4" cy="-10" r="2"/><circle class="trait" cx="4" cy="-10" r="2"/><path class="trait" d="M-5 0V5H5V0M-15 8L15 20M15 8L-15 20"/></g>
          <text class="accent" x="300" y="253" font-size="13" text-anchor="middle">SGH06</text>
          <text class="texte" x="300" y="271" font-size="13" text-anchor="middle">Toxicité aiguë</text>
          <g transform="translate(60 336)"><path class="chaud" d="M0 -42L42 0L0 42L-42 0Z"/><path class="trait" d="M0 -20V8"/><circle class="trait" cx="0" cy="16" r="2"/></g>
          <text class="accent" x="60" y="397" font-size="13" text-anchor="middle">SGH07</text>
          <text class="texte" x="60" y="415" font-size="13" text-anchor="middle">Nocif, irritant</text>
          <g transform="translate(180 336)"><path class="chaud" d="M0 -42L42 0L0 42L-42 0Z"/><circle class="trait" cx="0" cy="-19" r="6"/><path class="trait" d="M-15 18V-2Q-15 -9 -7 -9H7Q15 -9 15 -2V18M0 -4V14M-8 0L8 10M8 0L-8 10"/></g>
          <text class="accent" x="180" y="397" font-size="13" text-anchor="middle">SGH08</text>
          <text class="texte" x="180" y="415" font-size="13" text-anchor="middle">Danger santé</text>
          <g transform="translate(300 336)"><path class="chaud" d="M0 -42L42 0L0 42L-42 0Z"/><path class="trait" d="M-10 14V-18M-10 -4L-17 -11M-10 -8L-4 -14M-10 2L-5 -3M-20 14H22M18 6Q8 -4 0 6Q8 16 18 6ZM18 6L23 1V11Z"/></g>
          <text class="accent" x="300" y="397" font-size="13" text-anchor="middle">SGH09</text>
          <text class="texte" x="300" y="415" font-size="13" text-anchor="middle">Environnement</text>
        </svg>`,
      caption: 'Dessins simplifiés. Sur les emballages, le symbole est noir, sur fond blanc, dans un losange bordé de rouge.'
    },
    definitions: [
      { term: 'Règlement CLP', def: 'Règlement européen (CE) n° 1272/2008 sur la classification, l\'étiquetage et l\'emballage des substances et des mélanges.' },
      { term: 'Mention de danger (H)', def: 'Phrase codée qui décrit un danger. H2.. : danger physique. H3.. : danger pour la santé. H4.. : danger pour l\'environnement.' },
      { term: 'Conseil de prudence (P)', def: 'Phrase codée qui dit comment se protéger. P2.. : prévention. P3.. : conduite en cas d\'accident. P4.. : stockage. P5.. : élimination.' },
      { term: 'Mot d\'avertissement', def: '« Danger » pour les dangers les plus graves, « Attention » pour les autres.' },
      { term: 'Fiche de données de sécurité (FDS)', def: 'Document du fournisseur en 16 rubriques. Rubrique 2 : dangers. Rubrique 4 : premiers secours. Rubrique 7 : manipulation et stockage. Rubrique 8 : protections. Rubrique 10 : stabilité et réactions dangereuses.' },
      { term: 'Limite inférieure d\'explosivité (LIE)', def: 'Plus petite proportion d\'un gaz dans l\'air pour laquelle le mélange peut s\'enflammer. En dessous, il n\'y a pas assez de combustible.' },
      { term: 'Produits incompatibles', def: 'Produits dont le contact provoque une réaction dangereuse : échauffement, gaz toxique ou inflammable, incendie.' }
    ],
    formulas: [
      { tex: 'c_1 \\times V_1 = c_2 \\times V_2', legende: 'Dilution<br/>$c_1$ : concentration massique du produit concentré (g/L)<br/>$V_1$ : volume de produit concentré à prélever (L)<br/>$c_2$ : concentration voulue (g/L)<br/>$V_2$ : volume final de solution diluée (L)' },
      { tex: 'c = \\dfrac{m}{V}', legende: 'Concentration d\'un gaz ou d\'une vapeur répartie dans un local<br/>$c$ : concentration (g/m³)<br/>$m$ : masse de gaz libérée (g)<br/>$V$ : volume du local (m³)' },
      { tex: 'c = \\dfrac{x \\times M}{V_{\\text{m}}}', legende: 'Passage des ppm aux mg/m³<br/>$c$ : concentration (mg/m³)<br/>$x$ : teneur en volume (ppm)<br/>$M$ : masse molaire du gaz (g/mol)<br/>$V_{\\text{m}}$ : volume molaire, 24 L/mol à 20 °C environ' }
    ],
    method: {
      title: 'Préparer une intervention avec un produit chimique',
      steps: [
        'Lire l\'étiquette : pictogrammes, mot d\'avertissement, mentions H, conseils P.',
        'Chercher si un produit ou un procédé moins dangereux convient.',
        'Consulter la FDS : rubriques 4, 7, 8 et 10 au minimum.',
        'Aérer le local, vérifier les incompatibilités, préparer les protections et le point d\'eau.',
        'Doser et diluer selon la notice, puis étiqueter tout récipient de transvasement.',
        'Refermer, ranger au bon endroit et remettre les déchets à la filière adaptée.'
      ]
    },
    example: {
      statement: 'Le local technique d\'un magasin a un volume de 30 m³. Il abrite un groupe froid qui contient 0,50 kg de propane, un gaz classé H220, « Gaz extrêmement inflammable ». On donne la limite inférieure d\'explosivité du propane : 38 g/m³.<br/><br/>Toute la charge fuit. Le mélange peut-il s\'enflammer ?',
      steps: [
        'Concentration, si le gaz se répartit dans tout le local :$$c = \\dfrac{m}{V} = \\dfrac{500}{30} = 16{,}7\\ \\text{g/m}^3$$',
        'Comparaison à la limite :$$\\dfrac{16{,}7}{38} = 0{,}44$$La concentration moyenne atteint 44 % de la limite.',
        'Le propane est plus lourd que l\'air : il s\'accumule d\'abord près du sol. La limite peut donc y être dépassée, même si la moyenne est plus faible.'
      ],
      answer: 'La moyenne reste sous la limite, mais une zone inflammable peut se former près du sol. Il faut une détection et une ventilation en partie basse, sans source d\'étincelle.'
    },
    piege: '<strong>Croire qu\'un produit ménager ou familier est sans danger.</strong> L\'eau de Javel et un détartrant acide se vendent tous les deux en grande surface. Mélangés, ils dégagent du dichlore, un gaz toxique.<br/><br/>Autre confusion : penser qu\'un mélange de deux nettoyants nettoie mieux. On utilise un seul produit à la fois, et on rince entre deux produits.',
    recap: [
      'L\'étiquette porte les pictogrammes, le mot d\'avertissement, les mentions H et les conseils P.',
      'H décrit un danger, P dit comment se protéger.',
      'La fiche de données de sécurité compte 16 rubriques et complète l\'étiquette.',
      'On verse l\'acide dans l\'eau, jamais l\'eau dans l\'acide concentré.',
      'Un acide ne se mélange pas et ne se stocke pas avec de l\'eau de Javel.'
    ]
  },

  quiz: [
    {
      q: 'Un bidon porte le pictogramme SGH05 et la mention H314. De quel danger s\'agit-il ?',
      options: [
        'Le produit s\'enflamme facilement au contact d\'une étincelle',
        'Le produit brûle gravement la peau et abîme les yeux',
        'Le produit est mortel en cas d\'inhalation prolongée',
        'Le produit est dangereux pour les poissons des rivières'
      ],
      answer: 1,
      correction: 'SGH05 est le pictogramme de la corrosion. Les codes H3.. concernent la santé. L\'inflammabilité aurait un code H2.. et le danger pour l\'eau un code H4..'
    },
    {
      q: 'Que contient un conseil de prudence, codé P ?',
      options: [
        'Une description du danger que présente le produit',
        'Une liste des composants présents dans le mélange',
        'Une mesure à prendre pour éviter ou limiter un accident',
        'Une indication de la pression maximale de l\'emballage'
      ],
      answer: 2,
      correction: 'P280 demande par exemple de porter des protections. La description du danger est le rôle des mentions H.'
    },
    {
      q: 'Pour diluer un acide concentré, quel geste est correct ?',
      options: [
        'Verser lentement l\'acide dans l\'eau froide',
        'Verser rapidement l\'eau dans l\'acide',
        'Verser l\'acide dans de l\'eau très chaude',
        'Verser l\'eau goutte à goutte dans l\'acide'
      ],
      answer: 0,
      correction: 'La dilution dégage de la chaleur. Dans une grande quantité d\'eau, cette chaleur se répartit. Un peu d\'eau dans l\'acide peut se mettre à bouillir et projeter de l\'acide.'
    },
    {
      q: 'Un technicien a reçu du détartrant sur la main. Quelle rubrique de la FDS doit-il consulter en premier ?',
      options: [
        'La rubrique sur les propriétés physiques et chimiques',
        'La rubrique sur les informations de transport',
        'La rubrique sur l\'élimination des déchets',
        'La rubrique sur les premiers secours'
      ],
      answer: 3,
      correction: 'C\'est la rubrique 4. En pratique, il faut l\'avoir lue avant d\'intervenir : en cas de contact, on rince tout de suite et longtemps à l\'eau.'
    },
    {
      q: 'Quel mélange produit du dichlore, un gaz toxique ?',
      options: [
        'Eau de Javel et détartrant acide',
        'Eau de Javel et eau du robinet',
        'Détartrant acide et calcaire',
        'Détartrant acide et eau du robinet'
      ],
      answer: 0,
      correction: 'L\'acide fait réagir l\'hypochlorite de l\'eau de Javel, ce qui libère du dichlore. L\'acide et le calcaire dégagent aussi un gaz, mais c\'est du dioxyde de carbone.'
    },
    {
      q: 'Un fluide frigorigène porte les pictogrammes SGH02 et SGH04. Quelles précautions sont liées à ces deux symboles ?',
      options: [
        'Porter un masque à poussière et éviter le rejet à l\'égout',
        'Porter des gants contre les acides et neutraliser les fuites',
        'Éviter toute flamme et protéger la bouteille de la chaleur',
        'Éviter tout contact avec l\'eau et garder la bouteille couchée'
      ],
      answer: 2,
      correction: 'SGH02 signale un produit inflammable et SGH04 un gaz sous pression, dont la bouteille peut éclater si elle est chauffée. L\'acide correspondrait à SGH05.'
    },
    {
      q: 'Quelle différence fait-on entre danger et risque ?',
      options: [
        'Le danger concerne la santé, le risque concerne l\'incendie',
        'Le danger est une propriété du produit, le risque dépend de l\'exposition',
        'Le danger disparaît avec des gants, le risque reste toujours le même',
        'Le danger est indiqué par le code P, le risque par le code H'
      ],
      answer: 1,
      correction: 'Un acide dans un bidon fermé garde son danger, mais le risque est faible. Les protections et l\'aération réduisent le risque, pas le danger.'
    },
    {
      q: 'On transvase un détartrant dilué dans un pulvérisateur. Que faut-il faire ?',
      options: [
        'Rien, car le produit dilué ne présente plus de danger',
        'Garder l\'ancienne étiquette du pulvérisateur, même différente',
        'Écrire seulement la date de la dilution sur le bouchon',
        'Coller une étiquette avec le nom du produit et ses dangers'
      ],
      answer: 3,
      correction: 'Un récipient sans étiquette, ou avec une étiquette fausse, est une cause fréquente d\'accident. Un acide dilué peut encore irriter la peau et les yeux.'
    },
    {
      q: 'Où ranger un détartrant acide et un bidon d\'eau de Javel dans une chaufferie ?',
      options: [
        'Sur la même étagère, avec les bouchons bien serrés',
        'Dans le même bac de rétention, pour limiter les fuites',
        'Dans deux bacs de rétention séparés et éloignés',
        'L\'un au-dessus de l\'autre, l\'acide en position haute'
      ],
      answer: 2,
      correction: 'En cas de fuite, les deux liquides ne doivent pas pouvoir se rejoindre. Un bac commun favoriserait justement le mélange et le dégagement de dichlore.'
    },
    {
      q: 'Quelle mesure est la plus efficace pour réduire le risque chimique ?',
      options: [
        'Remplacer le produit par un autre, moins dangereux',
        'Porter des gants et des lunettes de protection',
        'Afficher une consigne à l\'entrée du local',
        'Ouvrir la porte du local pendant le travail'
      ],
      answer: 0,
      correction: 'Supprimer le danger protège tout le monde, sans dépendre du comportement de chacun. Les protections individuelles restent utiles, mais elles viennent en dernier.'
    }
  ],

  exercices: [
    {
      titre: 'Fuite de propane dans un local',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la réserve d\'une boulangerie', a: 'une armoire froide', m: [90, 150], s: [6, 12] },
          { t: 'la buanderie d\'un gîte', a: 'une petite pompe à chaleur', m: [120, 150], s: [8, 15] },
          { t: 'le local technique d\'un supermarché', a: 'un groupe froid', m: [500, 1000], s: [14, 30] }
        ]);
        const m = 10 * rand(cas.m[0] / 10, cas.m[1] / 10), s = rand(...cas.s), h = pick([2.4, 2.5, 2.6, 2.8]);
        const v = parseFloat((s * h).toFixed(1)), c = parseFloat((m / v).toFixed(1));
        const pc = Math.round(c / 38 * 100);
        return {
          statement: `Dans ${cas.t}, ${cas.a} contient ${nb(m)} g de propane. Le local a une surface de ${s} m² et une hauteur de ${nb(h, 1)} m. Le propane est classé H220, « Gaz extrêmement inflammable ». Sa limite inférieure d'explosivité est de 38 g/m³.<br/><br/>Pour l'analyse des risques, le frigoriste suppose que toute la charge s'échappe et se répartit dans le local fermé.<br/><br/><strong>Quelle est la concentration de propane dans l'air, en g/m³, arrondie au dixième ?</strong>`,
          answer: c, tolerance: Math.max(0.06, 0.012 * c), unit: 'g/m³',
          pieges: [m / s, v / m * 100, m / 38].filter(x => Math.abs(x - c) > 0.03 * c),
          hint: 'Calcule d\'abord le volume du local, puis divise la masse de propane par ce volume.',
          solution: [
            `Volume du local :$$V = ${s} \\times ${fr(h, 1)} = ${fr(v, 1)}\\ \\text{m}^3$$`,
            `Concentration moyenne :$$c = \\dfrac{${m}}{${fr(v, 1)}} = ${fr(c, 1)}\\ \\text{g/m}^3$$`,
            c < 38
              ? `Elle représente environ ${pc} % de la limite. Mais le propane est plus lourd que l'air : la concentration près du sol peut être bien plus forte que la moyenne.`
              : `La limite de 38 g/m³ est atteinte ou dépassée : une étincelle peut enflammer le mélange. Il faut réduire la charge, ventiler ou placer l'appareil dehors.`
          ]
        };
      }
    },
    {
      titre: 'Diluer un produit concentré',
      source: null,
      generate() {
        const cas = pick([
          { t: 'détartrer l\'échangeur d\'une production d\'eau chaude', p: 'un détartrant acide', c: [300, 380], d: [40, 70], v: [15, 40] },
          { t: 'nettoyer la batterie froide d\'une CTA', p: 'un dégraissant basique', c: [200, 300], d: [15, 30], v: [8, 20] },
          { t: 'désinfecter un bac de rétention après une inondation', p: 'une solution d\'eau de Javel', c: [90, 130], d: [4, 9], v: [10, 30] }
        ]);
        const c1 = 10 * rand(cas.c[0] / 10, cas.c[1] / 10), c2 = rand(...cas.d), v2 = rand(...cas.v);
        const v1 = arrondi(c2 * v2 / c1, 2);
        return {
          statement: `Pour ${cas.t}, Inès dispose d'${cas.p}. La concentration du produit pur est de ${c1} g/L. La notice demande une solution à ${c2} g/L. Il lui faut ${v2} L de solution prête à l'emploi.<br/><br/>Elle porte des gants et des lunettes, et elle remplit d'abord le seau d'eau avant de verser le produit.<br/><br/><strong>Quel volume de produit concentré doit-elle prélever, en L, arrondi au centième ?</strong>`,
          answer: v1, tolerance: Math.max(0.01, 0.012 * v1), unit: 'L',
          pieges: [v2 - v1, c1 / c2, c2 * v2 / (c1 - c2)].filter(x => Math.abs(x - v1) > Math.max(0.02, 0.025 * v1)),
          hint: 'La masse de produit actif est la même avant et après la dilution. Calcule-la dans la solution diluée.',
          solution: [
            `Masse de produit actif dans la solution voulue :$$m = ${c2} \\times ${v2} = ${c2 * v2}\\ \\text{g}$$`,
            `Volume de produit concentré qui contient cette masse :$$V_1 = \\dfrac{c_2 \\times V_2}{c_1} = \\dfrac{${c2 * v2}}{${c1}} = ${fr(v1, 2)}\\ \\text{L}$$`,
            `On met d'abord environ ${nb(v2 - v1, 1)} L d'eau dans le seau, puis on y verse lentement le produit : on obtient ${v2} L de solution.`
          ]
        };
      }
    },
    {
      titre: 'Lire un détecteur de monoxyde de carbone',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la chaufferie gaz d\'une résidence', x: [15, 60] },
          { t: 'un parking souterrain mal ventilé', x: [20, 90] },
          { t: 'un chantier chauffé par un appareil à combustion', x: [25, 120] }
        ]);
        const x = rand(...cas.x), c = parseFloat((x * 28 / 24).toFixed(1));
        return {
          statement: `Dans ${cas.t}, le détecteur portable d'un technicien affiche ${x} ppm de monoxyde de carbone. Le technicien sort aussitôt et fait aérer. Dans son rapport, il doit donner la valeur en mg/m³, l'unité utilisée par la fiche toxicologique.<br/><br/>La masse molaire du monoxyde de carbone est de 28 g/mol. Le volume molaire est de 24 L/mol. Une teneur de 1 ppm correspond à 1 mL de gaz par m³ d'air.<br/><br/><strong>Quelle est la concentration, en mg/m³, arrondie au dixième ?</strong>`,
          answer: c, tolerance: Math.max(0.1, 0.01 * c), unit: 'mg/m³',
          pieges: [x, x * 24 / 28, x * 28],
          hint: 'Trouve d\'abord la quantité de gaz, en millimoles, contenue dans 1 m³ d\'air. Passe ensuite à la masse.',
          solution: [
            `Dans 1 m³ d'air, il y a ${x} mL de monoxyde de carbone. Quantité de matière :$$n = \\dfrac{${x}}{24} = ${fr(x / 24, 3)}\\ \\text{mmol}$$`,
            `Masse dans 1 m³ :$$c = \\dfrac{${x} \\times 28}{24} = ${fr(c, 1)}\\ \\text{mg/m}^3$$`,
            'Ce gaz n\'a pas d\'odeur : seul un détecteur permet de le repérer. On ne revient dans le local qu\'après aération et nouvelle mesure.'
          ]
        };
      }
    },
    {
      titre: 'Le monoxyde de carbone en chaufferie',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'Quand une chaudière au méthane manque d\'air, elle produit du monoxyde de carbone CO. L\'extrait d\'une fiche toxicologique donne ces mentions :<br/><br/>H220 : gaz extrêmement inflammable.<br/>H331 : toxique par inhalation.<br/>H360D : peut nuire au fœtus.<br/>H372 : risque avéré d\'effets graves pour les organes à la suite d\'expositions répétées ou d\'une exposition prolongée.<br/><br/><strong>1. Écris une équation de la combustion incomplète du méthane qui forme du monoxyde de carbone et de l\'eau.<br/>2. Classe les quatre mentions : danger physique ou danger pour la santé. Donne le pictogramme associé à chacune.<br/>3. Rédige une note de quelques lignes pour avertir l\'exploitant de la chaufferie.<br/>4. Un collègue est trouvé inconscient dans le local. Que fais-tu ?</strong>',
      correction: [
        '<strong>1.</strong> Combustion incomplète :$$2\\,\\text{CH}_4 + 3\\,\\text{O}_2 \\rightarrow 2\\,\\text{CO} + 4\\,\\text{H}_2\\text{O}$$',
        '<strong>2.</strong> Danger physique : H220, avec la flamme (SGH02).<br/><br/>Dangers pour la santé : H331, avec la tête de mort (SGH06) ; H360D et H372, avec le buste et l\'étoile (SGH08).',
        '<strong>3.</strong> Exemple de note : « Si l\'arrivée d\'air frais est insuffisante, la chaudière produit du monoxyde de carbone. Ce gaz n\'a ni couleur ni odeur. Il est toxique par inhalation et peut tuer. Des expositions répétées abîment les organes, et il est dangereux pour l\'enfant à naître. Ne bouchez jamais les grilles de ventilation, faites entretenir la chaudière et installez un détecteur. »',
        '<strong>4.</strong> Ne pas se précipiter : le sauveteur peut être intoxiqué à son tour. Donner l\'alerte et appeler les secours. Aérer et couper la chaudière si c\'est possible sans s\'exposer. Sortir la victime seulement si l\'on peut le faire sans danger, puis suivre les consignes des secours.'
      ]
    },
    {
      titre: 'Lire l\'étiquette d\'un nettoyant',
      type: 'libre',
      source: null,
      enonce: 'Tu dois nettoyer la batterie d\'une CTA dans une école. Le bidon porte l\'étiquette de la figure.<br/><br/><strong>1. Quel est le nom du pictogramme et le danger signalé ici ?<br/>2. Que signifie le mot « Attention », par rapport au mot « Danger » ?<br/>3. Quelles protections prépares-tu ?<br/>4. Du produit atteint l\'œil d\'un collègue. Quel code te guide, et que fais-tu ?<br/>5. L\'étiquette suffit-elle pour savoir si ce produit abîme l\'aluminium des ailettes ? Où chercher ?</strong>',
      figure: {
        svg: `
          <svg viewBox="0 0 360 246" role="img" aria-labelledby="sc-e-t sc-e-d">
            <title id="sc-e-t">Étiquette d'un nettoyant pour batterie</title>
            <desc id="sc-e-d">L'étiquette porte le nom du produit, un losange avec un point d'exclamation, le mot Attention, la mention H319, et les conseils P280 et P305, P351, P338.</desc>
            <path class="trait-doux" d="M8 8H352V238H8Z"/>
            <text class="accent" x="20" y="34" font-size="15">Nettoyant pour batterie</text>
            <path class="chaud" d="M62 52L104 94L62 136L20 94Z"/>
            <path class="trait" d="M62 74V100"/>
            <circle class="trait" cx="62" cy="112" r="2"/>
            <text class="texte" x="124" y="72" font-size="15">ATTENTION</text>
            <text class="texte" x="124" y="98" font-size="13">H319 : provoque une sévère</text>
            <text class="texte" x="124" y="116" font-size="13">irritation des yeux.</text>
            <text class="texte" x="20" y="162" font-size="13">P280 : porter des gants et un</text>
            <text class="texte" x="20" y="180" font-size="13">équipement de protection des yeux.</text>
            <text class="texte" x="20" y="206" font-size="13">P305 + P351 + P338 : contact avec les</text>
            <text class="texte" x="20" y="224" font-size="13">yeux, rincer à l'eau plusieurs minutes.</text>
          </svg>`,
        caption: 'Étiquette simplifiée. Les textes des conseils de prudence sont abrégés.'
      },
      correction: [
        '<strong>1.</strong> C\'est le point d\'exclamation, SGH07. La mention H319 précise le danger : une sévère irritation des yeux.',
        '<strong>2.</strong> « Attention » signale un danger moins grave que « Danger ». Il ne veut pas dire que le produit est inoffensif.',
        '<strong>3.</strong> Des gants adaptés au produit et des lunettes fermées, comme le demande P280. Il faut aussi arrêter la CTA et aérer, pour ne pas envoyer le produit dans les classes.',
        '<strong>4.</strong> P305 + P351 + P338 : rincer l\'œil avec précaution à l\'eau pendant plusieurs minutes, enlever les lentilles si c\'est facile, puis continuer à rincer. Si l\'irritation persiste, consulter un médecin.',
        '<strong>5.</strong> Non. L\'étiquette ne parle pas des matériaux de la batterie. Il faut lire la notice technique du produit et la rubrique 10 de la FDS, qui traite des matières incompatibles.'
      ]
    },
    {
      titre: 'Choisir un antigel',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2025',
      enonce: 'Un bureau d\'études prévoit du monoéthylène glycol (MEG) dans un réseau d\'eau glacée. Le client demande s\'il ne vaut pas mieux du monopropylène glycol (MPG).<br/><br/>Extrait des fiches de données de sécurité :<br/><br/><table><tr><th>Produit</th><th>Classement</th></tr><tr><td>MEG pur</td><td>H302 : nocif en cas d\'ingestion</td></tr><tr><td>MPG pur</td><td>Non classé dangereux</td></tr></table><br/>À température et concentration égales, l\'eau additionnée de MPG est plus visqueuse que l\'eau additionnée de MEG.<br/><br/><strong>1. Quel pictogramme correspond à la mention H302 ?<br/>2. Un échangeur sépare ce réseau d\'un circuit d\'eau potable. Quel produit conseilles-tu, et pourquoi ?<br/>3. Quel est l\'inconvénient technique de ce choix pour la pompe ?<br/>4. Le MPG n\'est pas classé dangereux. Peut-on vider le réseau dans la rivière voisine ?</strong>',
      correction: [
        '<strong>1.</strong> Le point d\'exclamation, SGH07, qui signale ici un produit nocif.',
        '<strong>2.</strong> Le MPG. En cas de perçage de l\'échangeur, l\'antigel pourrait passer dans l\'eau potable. On choisit donc le produit qui n\'est pas nocif par ingestion. Le type d\'échangeur et la protection du réseau d\'eau potable doivent aussi être vérifiés.',
        '<strong>3.</strong> Il est plus visqueux : les pertes de pression augmentent, et la pompe consomme davantage pour le même débit.',
        '<strong>4.</strong> Non. « Non classé » ne veut pas dire « sans effet ». Le glycol consomme l\'oxygène de l\'eau en se dégradant, et le mélange contient aussi des additifs contre la corrosion et des métaux. On le récupère et on le confie à une filière de traitement.'
      ]
    },
    {
      titre: 'Ranger les produits d\'une chaufferie',
      type: 'libre',
      source: null,
      enonce: 'En prenant la maintenance d\'une chaufferie, tu trouves sur une même étagère, au-dessus de la chaudière : un bidon de détartrant à l\'acide chlorhydrique, un bidon d\'eau de Javel, une bouteille de propane pour chalumeau et une bouteille d\'eau minérale remplie d\'un liquide incolore, sans étiquette.<br/><br/>L\'étiquette de l\'eau de Javel porte la mention EUH031 : « Au contact d\'un acide, dégage un gaz toxique ».<br/><br/><strong>1. Repère quatre problèmes de stockage.<br/>2. Propose un rangement correct.<br/>3. Que fais-tu de la bouteille sans étiquette ?</strong>',
      correction: [
        '<strong>1.</strong> L\'acide et l\'eau de Javel sont côte à côte : une fuite dégagerait du dichlore. La bouteille de propane est près d\'une source de chaleur et d\'une flamme. Le liquide sans étiquette est inconnu, dans une bouteille alimentaire que quelqu\'un pourrait boire. Il n\'y a pas de bac de rétention.',
        '<strong>2.</strong> L\'acide et l\'eau de Javel vont dans deux bacs de rétention séparés et éloignés, dans un endroit frais, ventilé et fermé à clé, à hauteur basse. La bouteille de propane est debout, attachée, dans un lieu très ventilé, loin de la chaleur et des autres produits.<br/><br/>Les FDS sont rangées dans un classeur accessible.',
        '<strong>3.</strong> Ne pas l\'ouvrir pour la sentir et ne pas la vider à l\'évier. On l\'isole, on écrit « produit inconnu » dessus et on la confie au responsable pour une élimination par une entreprise spécialisée.'
      ]
    }
  ],

  probleme: {
    context: 'L\'échangeur à plaques d\'une production d\'eau chaude est entartré. On estime le dépôt à 500 g de carbonate de calcium CaCO₃. Le détartrant est une solution d\'acide chlorhydrique à 380 g de HCl par litre. Son étiquette indique : Danger, SGH05 et SGH07, H290 (peut être corrosif pour les métaux), H314 (graves brûlures de la peau et graves lésions des yeux), H335 (peut irriter les voies respiratoires).<br/><br/>On prépare 20 L de solution à 57 g/L. La réaction est :$$\\text{CaCO}_3 + 2\\,\\text{HCl} \\rightarrow \\text{CaCl}_2 + \\text{CO}_2 + \\text{H}_2\\text{O}$$Le local a un volume de 15 m³. La consigne de l\'entreprise impose une teneur ajoutée en CO₂ inférieure à 0,5 % en volume. Masses molaires : CaCO₃, 100 g/mol ; HCl, 36,5 g/mol. Volume molaire : 24 L/mol.',
    tasks: [
      'Associer les mentions H aux pictogrammes, puis choisir les protections de l\'opérateur.',
      'Calculer le volume de détartrant concentré et le volume d\'eau. Décrire l\'ordre des opérations.',
      'Vérifier que la quantité d\'acide suffit pour dissoudre tout le dépôt.',
      'Calculer le volume de dioxyde de carbone formé et sa teneur dans le local sans ventilation. Conclure.',
      'Après le détartrage, un collègue veut désinfecter aussitôt le circuit à l\'eau de Javel. Que répondre ?'
    ],
    solutions: [
      'SGH05, la corrosion, correspond à H290 et H314. SGH07, le point d\'exclamation, correspond à H335.<br/><br/>Protections : gants résistants aux acides, lunettes fermées ou écran facial, vêtement couvrant et bottes. Un point d\'eau pour rincer doit être tout proche. La FDS précise le type de gants en rubrique 8.',
      'Volume de détartrant :$$V_1 = \\dfrac{57 \\times 20}{380} = 3{,}0\\ \\text{L}$$Volume d\'eau : environ $20 - 3{,}0 = 17\\ \\text{L}$.<br/><br/>On met d\'abord l\'eau froide dans le récipient, puis on verse lentement l\'acide en remuant. On étiquette le récipient.',
      'Quantité de carbonate de calcium :$$n = \\dfrac{500}{100} = 5{,}0\\ \\text{mol}$$Il faut deux fois plus d\'acide, soit 10 mol :$$m = 10 \\times 36{,}5 = 365\\ \\text{g}$$La solution contient $57 \\times 20 = 1140\\ \\text{g}$ d\'acide : c\'est suffisant. Il reste donc de l\'acide à la fin.',
      'Il se forme autant de CO₂ que de CaCO₃ consommé, soit 5,0 mol :$$V = 5{,}0 \\times 24 = 120\\ \\text{L}$$Teneur dans le local :$$\\dfrac{120}{15\\,000} = 0{,}008 = 0{,}8\\ \\%$$La consigne de 0,5 % est dépassée : il faut ventiler pendant toute l\'opération, et laisser le gaz sortir du circuit pour éviter une montée en pression.',
      'Il faut refuser. Il reste de l\'acide dans le circuit : au contact de l\'eau de Javel, il dégagerait du dichlore, un gaz toxique.<br/><br/>On vidange, on neutralise et on rince abondamment. On contrôle le pH de l\'eau de rinçage avant toute autre opération. Les solutions usées suivent la filière indiquée en rubrique 13 de la FDS.'
    ],
    finalAnswer: 'On verse 3,0 L de détartrant dans 17 L d\'eau, avec gants et lunettes, dans un local ventilé, car 120 L de dioxyde de carbone se dégagent. On rince complètement avant d\'utiliser un autre produit.'
  }
});
