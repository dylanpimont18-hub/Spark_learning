/* =========================================================
   Spark Learning – data/bts-prep/bts-prep-puissances.js
   Remise à niveau : puissances de 10 et notation scientifique
   ========================================================= */

window.MODULES.push({
  id: 'bts-prep-puissances',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Puissances de 10 et notation scientifique',
  subtitle: 'Écrire et calculer avec de très grands et de très petits nombres',
  keywords: ['Puissance de 10', 'Notation scientifique', 'Exposant', 'Préfixes', 'Ordre de grandeur', 'Conversion de surface'],

  cours: {
    intro: 'Tu calcules la résistance d\'un câble qui alimente une pompe. La résistivité du cuivre vaut 0,000 000 017 Ω·m et la section du câble 0,000 002 5 m².<br/><br/>Avec autant de zéros, une faute de recopie est presque certaine. Les puissances de 10 permettent d\'écrire ces nombres en quelques caractères et de calculer sans compter les zéros.',
    principe: '<strong>L\'exposant compte les rangs.</strong> $10^4$ vaut 10 000 : la virgule s\'est déplacée de quatre rangs. $10^{-3}$ vaut 0,001 : trois rangs dans l\'autre sens.<br/><br/><strong>La notation scientifique</strong> sépare un nombre en deux parties : un nombre compris entre 1 et 10, et une puissance de 10. Un grand nombre a un exposant positif, un nombre plus petit que 1 a un exposant négatif.<br/><br/><strong>Pour calculer</strong>, on traite les deux parties séparément. On multiplie ou on divise les nombres simples d\'un côté. De l\'autre, on additionne ou on soustrait les exposants.<br/><br/><strong>Les préfixes</strong> des unités sont des puissances de 10 déguisées : « kilo » signifie $10^3$, « milli » signifie $10^{-3}$.',
    diagram: {
      title: 'La virgule se déplace, l\'exposant compte les rangs',
      svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="ppu-t ppu-d">
          <title id="ppu-t">Passage en notation scientifique d'un grand et d'un petit nombre</title>
          <desc id="ppu-d">En haut, dans 47 500, la virgule recule de quatre rangs vers la gauche : on obtient 4,75 fois 10 puissance 4. En bas, dans 0,000 023, la virgule avance de cinq rangs vers la droite : on obtient 2,3 fois 10 puissance moins 5.</desc>
          <text class="texte" x="60" y="70" font-size="20" text-anchor="middle">4</text>
          <text class="texte" x="100" y="70" font-size="20" text-anchor="middle">7</text>
          <text class="texte" x="140" y="70" font-size="20" text-anchor="middle">5</text>
          <text class="texte" x="180" y="70" font-size="20" text-anchor="middle">0</text>
          <text class="texte" x="220" y="70" font-size="20" text-anchor="middle">0</text>
          <path class="trait" d="M240 46Q220 24 200 46Q180 24 160 46Q140 24 120 46Q100 24 80 46M80.500 37L80 46.500L89 43"/>
          <text class="texte-doux" x="160" y="20" font-size="13" text-anchor="middle">4 rangs vers la gauche</text>
          <text class="accent" x="160" y="102" font-size="16" text-anchor="middle">47 500 = 4,75 × 10⁴</text>
          <path class="pointille" d="M20 124H340"/>
          <text class="texte" x="50" y="196" font-size="20" text-anchor="middle">0</text>
          <text class="texte" x="68" y="196" font-size="20" text-anchor="middle">,</text>
          <text class="texte" x="90" y="196" font-size="20" text-anchor="middle">0</text>
          <text class="texte" x="130" y="196" font-size="20" text-anchor="middle">0</text>
          <text class="texte" x="170" y="196" font-size="20" text-anchor="middle">0</text>
          <text class="texte" x="210" y="196" font-size="20" text-anchor="middle">0</text>
          <text class="texte" x="250" y="196" font-size="20" text-anchor="middle">2</text>
          <text class="texte" x="290" y="196" font-size="20" text-anchor="middle">3</text>
          <path class="froid" d="M70 172Q90 150 110 172Q130 150 150 172Q170 150 190 172Q210 150 230 172Q250 150 270 172M261 169L270 172.500L269.500 163"/>
          <text class="texte-doux" x="170" y="148" font-size="13" text-anchor="middle">5 rangs vers la droite</text>
          <text class="accent" x="170" y="230" font-size="16" text-anchor="middle">0,000 023 = 2,3 × 10⁻⁵</text>
        </svg>`,
      caption: 'Un grand nombre donne un exposant positif, un nombre plus petit que 1 donne un exposant négatif.'
    },
    definitions: [
      { term: 'Puissance de 10', def: '$10^n$ s\'écrit avec un 1 suivi de $n$ zéros quand $n$ est positif : $10^3 = 1000$. Un exposant négatif donne un nombre plus petit que 1 : $10^{-3} = \\dfrac{1}{10^3} = 0{,}001$. Et $10^0 = 1$.' },
      { term: 'Notation scientifique', def: 'Écriture $a \\times 10^n$, où $a$ est compris entre 1 inclus et 10 exclu. Exemple : 320 000 s\'écrit $3{,}2 \\times 10^5$.' },
      { term: 'Préfixes plus grands que l\'unité', def: 'kilo (k) : $10^3$. Méga (M) : $10^6$. Giga (G) : $10^9$. Téra (T) : $10^{12}$.' },
      { term: 'Préfixes plus petits que l\'unité', def: 'milli (m) : $10^{-3}$. Micro (µ) : $10^{-6}$. Nano (n) : $10^{-9}$. Pico (p) : $10^{-12}$.' },
      { term: 'Ordre de grandeur', def: 'Puissance de 10 la plus proche d\'un nombre. Il sert à vérifier un résultat de tête, avant de faire confiance à la calculatrice.' }
    ],
    formulas: [
      { tex: '10^a \\times 10^b = 10^{a+b}', legende: 'Produit : on additionne les exposants. Exemple : $10^3 \\times 10^{-5} = 10^{-2}$' },
      { tex: '\\dfrac{10^a}{10^b} = 10^{a-b}', legende: 'Quotient : on soustrait les exposants. Exemple : $\\dfrac{10^2}{10^{-2}} = 10^{2-(-2)} = 10^4$' },
      { tex: '(10^a)^b = 10^{a \\times b}', legende: 'Puissance d\'une puissance : on multiplie les exposants. Exemple : $(10^{-3})^2 = 10^{-6}$' },
      { tex: '\\begin{aligned} 1\\ \\text{mm}^2 &= 10^{-6}\\ \\text{m}^2 \\\\[4pt] 1\\ \\text{cm}^2 &= 10^{-4}\\ \\text{m}^2 \\\\[4pt] 1\\ \\text{cm}^3 &= 10^{-6}\\ \\text{m}^3 \\end{aligned}', legende: 'Pour une surface, l\'exposant de la longueur est multiplié par 2. Pour un volume, il est multiplié par 3.' }
    ],
    method: {
      title: 'Calculer avec des puissances de 10',
      steps: [
        'Remplacer chaque préfixe par sa puissance de 10, pour travailler en unités de base.',
        'Regrouper les nombres simples d\'un côté et les puissances de 10 de l\'autre.',
        'Calculer les nombres simples.',
        'Additionner les exposants pour un produit, les soustraire pour un quotient.',
        'Si le nombre simple n\'est pas entre 1 et 10, déplacer la virgule et corriger l\'exposant. Choisir enfin le préfixe le plus lisible.'
      ]
    },
    example: {
      statement: 'Un câble de cuivre a une longueur de 50 m et une section de 2,5 mm². La résistivité du cuivre est $\\rho = 1{,}7 \\times 10^{-8}$ Ω·m.<br/><br/>Calculer sa résistance avec la relation $R = \\dfrac{\\rho \\times L}{S}$.',
      steps: [
        'On convertit la section en m² :$$S = 2{,}5\\ \\text{mm}^2 = 2{,}5 \\times 10^{-6}\\ \\text{m}^2$$',
        'On pose le calcul :$$R = \\dfrac{1{,}7 \\times 10^{-8} \\times 50}{2{,}5 \\times 10^{-6}}$$',
        'On calcule les nombres simples :$$\\dfrac{1{,}7 \\times 50}{2{,}5} = 34$$',
        'On calcule les puissances de 10 :$$\\dfrac{10^{-8}}{10^{-6}} = 10^{-8-(-6)} = 10^{-2}$$',
        'Résultat :$$R = 34 \\times 10^{-2} = 0{,}34\\ \\Omega$$En notation scientifique, $R = 3{,}4 \\times 10^{-1}\\ \\Omega$.'
      ],
      answer: 'La résistance du câble est de 0,34 Ω, soit 340 mΩ.'
    },
    piege: '<strong>Oublier d\'élever le préfixe au carré ou au cube.</strong> 1 mm² ne vaut pas $10^{-3}$ m², mais $10^{-3} \\times 10^{-3} = 10^{-6}$ m². Une surface est un produit de deux longueurs : chacune apporte son exposant.<br/><br/>Avec $10^{-3}$, la section du câble serait mille fois trop grande, et sa résistance mille fois trop petite.',
    recap: [
      'L\'exposant compte les rangs dont la virgule se déplace : positif pour un grand nombre, négatif pour un petit.',
      'En notation scientifique, le premier nombre est compris entre 1 et 10.',
      'Produit : on additionne les exposants. Quotient : on les soustrait.',
      'Une unité de surface a un exposant doublé, une unité de volume un exposant triplé.',
      'On vérifie toujours l\'ordre de grandeur : un « kilo » oublié change le résultat d\'un facteur 1 000.'
    ]
  },

  quiz: [
    {
      q: 'Combien vaut $3{,}5 \\times 10^3 \\times 2 \\times 10^4$ ?',
      options: ['$5{,}5 \\times 10^7$', '$7 \\times 10^7$', '$7 \\times 10^{12}$', '$7 \\times 10^1$'],
      answer: 1,
      correction: '$3{,}5 \\times 2 = 7$ et $10^3 \\times 10^4 = 10^{3+4} = 10^7$. L\'exposant 12 vient d\'une multiplication des exposants, et 5,5 d\'une addition des nombres simples.'
    },
    {
      q: 'Combien vaut $\\dfrac{8{,}4 \\times 10^{-6}}{2 \\times 10^{-3}}$ ?',
      options: ['$4{,}2 \\times 10^{-9}$', '$4{,}2 \\times 10^{9}$', '$4{,}2 \\times 10^{-3}$', '$4{,}2 \\times 10^{2}$'],
      answer: 2,
      correction: '$\\dfrac{8{,}4}{2} = 4{,}2$ et $-6 - (-3) = -3$. L\'exposant −9 vient d\'une addition des exposants, et l\'exposant 2 d\'une division des exposants entre eux.'
    },
    {
      q: 'Comment s\'écrit 0,000 047 en notation scientifique ?',
      options: ['$47 \\times 10^{-6}$', '$4{,}7 \\times 10^{-4}$', '$4{,}7 \\times 10^{5}$', '$4{,}7 \\times 10^{-5}$'],
      answer: 3,
      correction: 'La virgule avance de cinq rangs pour arriver après le 4. L\'écriture $47 \\times 10^{-6}$ a la bonne valeur, mais 47 n\'est pas compris entre 1 et 10 : ce n\'est pas la notation scientifique.'
    },
    {
      q: 'Une chaudière a une puissance de 7,5 kW. Quelle est cette puissance en watts, en notation scientifique ?',
      options: ['$7{,}5 \\times 10^3$ W', '$75 \\times 10^2$ W', '$7{,}5 \\times 10^6$ W', '$7{,}5 \\times 10^{-3}$ W'],
      answer: 0,
      correction: '« Kilo » signifie $10^3$. L\'écriture $75 \\times 10^2$ donne la même valeur, mais son premier nombre dépasse 10. L\'exposant 6 correspond à « méga ».'
    },
    {
      q: 'Un capteur délivre un courant de 35 mA. Combien d\'ampères cela fait-il ?',
      options: ['0,35 A', '35 000 A', '0,035 A', '0,000 035 A'],
      answer: 2,
      correction: '« Milli » signifie $10^{-3}$ : $35 \\times 10^{-3} = 0{,}035$ A. La valeur 0,000 035 A correspondrait à 35 µA.'
    },
    {
      q: 'Un câble a une section de 2,5 mm². Quelle est cette section en m² ?',
      options: ['$2{,}5 \\times 10^{-3}$ m²', '$2{,}5 \\times 10^{-6}$ m²', '$2{,}5 \\times 10^{-4}$ m²', '$2{,}5 \\times 10^{-9}$ m²'],
      answer: 1,
      correction: '1 mm vaut $10^{-3}$ m, donc 1 mm² vaut $(10^{-3})^2 = 10^{-6}$ m². L\'exposant −3 est celui des longueurs, et −9 celui des volumes.'
    },
    {
      q: 'Une goutte d\'huile a un volume de 8 mm³. Quel est ce volume en m³ ?',
      options: ['$8 \\times 10^{-3}$ m³', '$8 \\times 10^{-6}$ m³', '$8 \\times 10^{-12}$ m³', '$8 \\times 10^{-9}$ m³'],
      answer: 3,
      correction: 'Un volume est un produit de trois longueurs : $(10^{-3})^3 = 10^{-9}$. L\'exposant −6 correspond à une surface en mm² ou à un volume en cm³.'
    },
    {
      q: 'Un condensateur porte l\'indication 0,000 047 F. Quelle autre écriture désigne la même capacité ?',
      options: ['47 µF', '47 mF', '4,7 nF', '47 MF'],
      answer: 0,
      correction: '0,000 047 F vaut $47 \\times 10^{-6}$ F, et $10^{-6}$ correspond au préfixe « micro ». 47 mF serait mille fois trop grand. Un « M » majuscule signifie méga, soit un million.'
    },
    {
      q: 'Une centrale produit 1,5 GW. Combien de chaudières de 150 kW faudrait-il pour atteindre la même puissance ?',
      options: ['100', '1 000', '10 000', '10 000 000'],
      answer: 2,
      correction: 'On met les deux puissances en watts :$$\\dfrac{1{,}5 \\times 10^9}{1{,}5 \\times 10^5} = 10^4$$Il en faudrait 10 000. La valeur 10 000 000 oublie le « kilo » des 150 kW.'
    },
    {
      q: 'Un réseau de chaleur utilise une chaudière de 85 kW. Quelle est sa puissance en MW ?',
      options: ['0,85 MW', '0,085 MW', '8,5 MW', '85 000 MW'],
      answer: 1,
      correction: '1 MW vaut 1 000 kW, donc $\\dfrac{85}{1000} = 0{,}085$ MW. La valeur 85 000 vient d\'une multiplication : elle donnerait la puissance en watts.'
    },
    {
      q: 'Une pompe débite 250 L/min. Quel est son débit en m³/s ?',
      options: ['$2{,}5 \\times 10^{-1}$ m³/s', '$1{,}5 \\times 10^{1}$ m³/s', '$4{,}2 \\times 10^{0}$ m³/s', '$4{,}2 \\times 10^{-3}$ m³/s'],
      answer: 3,
      correction: '250 L font 0,250 m³, et une minute compte 60 s :$$\\dfrac{0{,}250}{60} \\approx 4{,}2 \\times 10^{-3}$$Le résultat 4,2 est en L/s. Le résultat $2{,}5 \\times 10^{-1}$ est en m³/min.'
    },
    {
      q: 'Une eau de chauffage contient 45 mg/L de calcium. Quelle est cette concentration en g/L ?',
      options: ['$4{,}5 \\times 10^{-2}$ g/L', '$4{,}5 \\times 10^{-3}$ g/L', '$4{,}5 \\times 10^{4}$ g/L', '$4{,}5 \\times 10^{1}$ g/L'],
      answer: 0,
      correction: '$45 \\times 10^{-3} = 0{,}045$, soit $4{,}5 \\times 10^{-2}$ g/L. L\'exposant −3 est celui de « milli », mais il faut le corriger quand on passe de 45 à 4,5.'
    }
  ],

  exercices: [
    {
      titre: 'Trouver l\'exposant',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Une ingénieure note la puissance d\'un réseau de chaleur, en watts', n: [5, 6, 7] },
          { t: 'Un technicien relève la résistance d\'isolement d\'un moteur, en ohms', n: [5, 6, 7, 8] },
          { t: 'Une laborantine note l\'épaisseur d\'un dépôt de tartre, en mètres', n: [-5, -4] },
          { t: 'Un frigoriste convertit le diamètre d\'un tube capillaire en mètres', n: [-4] }
        ]);
        const n = pick(cas.n), a10 = rand(11, 99);
        const a = a10 % 10 ? a10 : a10 + 1;
        const txt = n > 0 ? nb(a * Math.pow(10, n - 1)) : '0,' + '0'.repeat(-n - 1) + a;
        return {
          statement: `${cas.t}. Le résultat est ${txt.replace('.', ',')}. Pour éviter une faute de zéros dans son rapport, la valeur doit être écrite sous la forme $a \\times 10^n$, avec $a$ compris entre 1 et 10.<br/><br/><strong>Quelle est la valeur de l'exposant $n$ ?</strong> N'oublie pas son signe s'il est négatif.`,
          answer: n, tolerance: 0.1, unit: '',
          pieges: [-n, n - 1, n + 1],
          hint: 'Place la virgule juste après le premier chiffre différent de zéro. Compte ensuite les rangs qu\'elle a franchis.',
          solution: [
            `Le premier chiffre différent de zéro est ${Math.floor(a / 10)}. On place la virgule juste après lui : $a = ${fr(a / 10)}$.`,
            n > 0 ? `La virgule a reculé de ${n} rangs vers la gauche. Le nombre est grand : l'exposant est positif.` : `La virgule a avancé de ${-n} rangs vers la droite. Le nombre est plus petit que 1 : l'exposant est négatif.`,
            `Écriture scientifique :$$${fr(a / 10)} \\times 10^{${n}}$$L'exposant est donc $n = ${n}$.`
          ]
        };
      }
    },
    {
      titre: 'Section d\'une gaine ou d\'un tube',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Une gaine rectangulaire de ventilation', s: [6, 20], m: 100, u: 'cm', e: -4 },
          { t: 'Un conduit d\'extraction de cuisine', s: [12, 36], m: 100, u: 'cm', e: -4 },
          { t: 'Un collecteur de chaufferie', s: [20, 80], m: 100, u: 'mm', e: -6 },
          { t: 'Le corps d\'un filtre à eau', s: [15, 60], m: 100, u: 'mm', e: -6 }
        ]);
        const s = rand(cas.s[0], cas.s[1]) * cas.m + (cas.u === 'cm' ? 0 : 50 * rand(0, 1));
        const d = cas.u === 'cm' ? 2 : 5;
        const m2 = parseFloat((s * Math.pow(10, cas.e)).toFixed(d + 1));
        return {
          statement: `${cas.t} a une section intérieure de ${nb(s)} ${cas.u}². Pour calculer la vitesse du fluide, Paul doit diviser un débit en m³/s par une section en m². Il commence donc par convertir la section.<br/><br/><strong>Quelle est la section en m² ?</strong> Donne la valeur exacte, sous forme décimale.`,
          answer: m2, tolerance: m2 * 0.005, unit: 'm²',
          pieges: [s * Math.pow(10, cas.e / 2), s * Math.pow(10, cas.e / 2 * 3)],
          hint: `1 ${cas.u} vaut $10^{${cas.e / 2}}$ m. Une surface est le produit de deux longueurs : que devient l'exposant ?`,
          solution: [
            `On convertit l'unité de surface :$$1\\ \\text{${cas.u}}^2 = (10^{${cas.e / 2}})^2\\ \\text{m}^2 = 10^{${cas.e}}\\ \\text{m}^2$$`,
            `On applique à la section :$$${s} \\times 10^{${cas.e}} = ${fr(m2)}\\ \\text{m}^2$$`
          ]
        };
      }
    },
    {
      titre: 'Résistance d\'un câble d\'alimentation',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la pompe d\'une chaufferie', l: [20, 60], s: [1.5, 2.5, 4] },
          { t: 'une centrale de traitement d\'air en toiture', l: [50, 120], s: [4, 6, 10] },
          { t: 'un aérotherme d\'atelier', l: [15, 45], s: [1.5, 2.5] }
        ]);
        const l = rand(cas.l[0], cas.l[1]), s = pick(cas.s);
        const r = parseFloat((17 * l / s).toFixed(0));
        return {
          statement: `Un électricien prépare le câble en cuivre qui alimente ${cas.t}. Un conducteur mesure ${l} m et sa section est de ${nb(s)} mm². La résistivité du cuivre est de $1{,}7 \\times 10^{-8}$ Ω·m.<br/><br/>Il calcule la résistance du conducteur avec la relation $R = \\dfrac{\\rho \\times L}{S}$, pour vérifier ensuite la chute de tension.<br/><br/><strong>Quelle est la résistance du conducteur, en mΩ, arrondie à l'unité ?</strong>`,
          answer: r, tolerance: Math.max(1, 0.01 * r), unit: 'mΩ',
          pieges: [r / 1000, 17 * s / l, r * 1000],
          hint: 'Mets la section en m² avec une puissance de 10, puis traite les nombres simples et les exposants séparément. Le résultat est en ohms : il reste à le passer en milliohms.',
          solution: [
            `Section en m² :$$S = ${fr(s)} \\times 10^{-6}\\ \\text{m}^2$$`,
            `On pose le calcul, puis on regroupe :$$\\begin{aligned} R &= \\dfrac{1{,}7 \\times 10^{-8} \\times ${l}}{${fr(s)} \\times 10^{-6}} \\\\[8pt] R &= \\dfrac{1{,}7 \\times ${l}}{${fr(s)}} \\times 10^{-2} \\\\[8pt] R &\\approx ${fr(r / 1000, 3)}\\ \\Omega \\end{aligned}$$`,
            `On multiplie par 1 000 pour passer en milliohms :$$R \\approx ${r}\\ \\text{mΩ}$$`
          ]
        };
      }
    },
    {
      titre: 'Énergie d\'une production, en gigajoules',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Une chaudière à bois', p: [120, 400], h: [6, 14] },
          { t: 'Un groupe d\'eau glacée', p: [60, 250], h: [8, 16] },
          { t: 'Une pompe à chaleur de piscine', p: [40, 90], h: [10, 20] }
        ]);
        const p = 5 * rand(cas.p[0] / 5, cas.p[1] / 5), h = rand(cas.h[0], cas.h[1]);
        const e = parseFloat((p * h * 3600 / 1e6).toFixed(2));
        const s = h * 3600;
        return {
          statement: `${cas.t} fonctionne à ${p} kW pendant ${h} heures. Pour comparer cette énergie à une documentation étrangère, l'exploitant doit l'exprimer en gigajoules. L'énergie en joules est le produit de la puissance en watts par la durée en secondes.<br/><br/><strong>Quelle énergie l'appareil a-t-il fournie, en GJ, arrondie au centième ?</strong>`,
          answer: e, tolerance: Math.max(0.01, 0.005 * e), unit: 'GJ',
          pieges: [e / 1000, e * 1000, e / 60, p * h / 1000],
          hint: 'Une heure compte 3 600 secondes. Écris les kilowatts avec $10^3$, et souviens-toi que « giga » signifie $10^9$.',
          solution: [
            `Durée en secondes :$$${h} \\times 3600 = ${s}\\ \\text{s}$$`,
            `Énergie en joules :$$${p} \\times 10^3 \\times ${s} = ${p * s} \\times 10^3\\ \\text{J}$$`,
            `On divise par $10^9$ pour passer en gigajoules :$$\\dfrac{${p * s} \\times 10^3}{10^9} = ${p * s} \\times 10^{-6} \\approx ${fr(e, 2)}\\ \\text{GJ}$$`
          ]
        };
      }
    },
    {
      titre: 'Corriger le calcul d\'un collègue',
      type: 'libre',
      source: null,
      enonce: 'Yanis calcule la résistance d\'un conducteur de cuivre de 30 m et de section 4 mm², avec $\\rho = 1{,}7 \\times 10^{-8}$ Ω·m. Il écrit :$$\\dfrac{51 \\times 10^{-8}}{4 \\times 10^{-6}} = 12{,}75 \\times 10^{-14}\\ \\Omega$$Il en conclut que la résistance est quasi nulle et que la chute de tension peut être négligée.<br/><br/><strong>1. Le numérateur et la conversion de la section sont-ils justes ?<br/>2. Quelle règle n\'a pas été respectée ? Corrige le résultat et donne-le en mΩ.<br/>3. Le courant est de 20 A. Quelle tension est perdue dans ce conducteur, sachant que $U = R \\times I$ ?</strong>',
      correction: [
        '<strong>1.</strong> Oui. $1{,}7 \\times 30 = 51$, et 4 mm² valent bien $4 \\times 10^{-6}$ m².',
        '<strong>2.</strong> Dans une division, on soustrait les exposants. Yanis les a additionnés.$$\\begin{aligned} \\dfrac{10^{-8}}{10^{-6}} &= 10^{-8-(-6)} = 10^{-2} \\\\[8pt] R &= 12{,}75 \\times 10^{-2} = 0{,}1275\\ \\Omega \\end{aligned}$$La résistance vaut 127,5 mΩ.',
        '<strong>3.</strong> Tension perdue :$$U = 0{,}1275 \\times 20 = 2{,}55\\ \\text{V}$$Elle est faible, mais elle n\'est pas nulle. Il faut aussi compter le conducteur de retour, qui en perd autant.'
      ]
    },
    {
      titre: 'Énergie stockée dans un condensateur de démarrage',
      type: 'libre',
      source: null,
      enonce: 'Avant d\'ouvrir le coffret d\'un variateur de ventilateur, une technicienne attend la décharge des condensateurs. La notice indique une capacité de 470 µF, chargée sous 400 V. L\'énergie stockée se calcule avec la relation $E = \\dfrac{1}{2} \\times C \\times U^2$, en joules.<br/><br/><strong>1. Écris la capacité en farads et la tension en volts, en notation scientifique.<br/>2. Calcule l\'énergie stockée.<br/>3. Refais le calcul pour un petit condensateur de carte électronique, de même capacité mais chargé sous 12 V. Donne le résultat en mJ et compare.</strong>',
      correction: [
        '<strong>1.</strong> « Micro » signifie $10^{-6}$ :$$\\begin{aligned} C &= 470 \\times 10^{-6} = 4{,}7 \\times 10^{-4}\\ \\text{F} \\\\[4pt] U &= 4 \\times 10^2\\ \\text{V} \\end{aligned}$$',
        '<strong>2.</strong> Le carré de la tension vaut $(4 \\times 10^2)^2 = 16 \\times 10^4$.$$\\begin{aligned} E &= 0{,}5 \\times 4{,}7 \\times 10^{-4} \\times 16 \\times 10^4 \\\\[4pt] E &= 0{,}5 \\times 4{,}7 \\times 16 \\times 10^0 \\\\[4pt] E &= 37{,}6\\ \\text{J} \\end{aligned}$$',
        '<strong>3.</strong> Avec 12 V, $U^2 = 144$ :$$\\begin{aligned} E &= 0{,}5 \\times 4{,}7 \\times 10^{-4} \\times 144 \\\\[4pt] E &\\approx 3{,}38 \\times 10^{-2}\\ \\text{J} \\end{aligned}$$L\'énergie est de 33,8 mJ environ. Elle est plus de mille fois plus petite, car la tension intervient au carré. C\'est pourquoi on respecte le temps de décharge indiqué par la notice du variateur.'
      ]
    }
  ],

  probleme: {
    context: 'Un coffret électrique alimente une petite pompe de relevage sous 230 V. Le courant vaut 16 A et traverse trois tronçons de câble en cuivre, placés l\'un après l\'autre. Les longueurs de conducteur, aller et retour compris, sont les suivantes : tronçon A, 40 m en 6 mm² ; tronçon B, 20 m en 2,5 mm² ; tronçon C, 10 m en 1,5 mm².<br/><br/>La résistivité du cuivre est $\\rho = 1{,}7 \\times 10^{-8}$ Ω·m. Le cahier des charges limite la chute de tension à 3 % de la tension d\'alimentation.',
    figure: {
      svg: `
        <svg viewBox="0 0 360 150" role="img" aria-labelledby="ppu-t2 ppu-d2">
          <title id="ppu-t2">Trois tronçons de câble en série</title>
          <desc id="ppu-d2">Entre le coffret de 230 V et la pompe, trois tronçons se suivent : A en 6 mm², B en 2,5 mm² et C en 1,5 mm². Le même courant de 16 A les traverse.</desc>
          <path class="trait" d="M10 50H56V100H10ZM298 50H354V100H298Z"/>
          <path class="trait" d="M56 75H298"/>
          <path class="axe" d="M140 67V83M224 67V83"/>
          <path class="trait" d="M68 70.500L76 75L68 79.500"/>
          <text class="texte" x="33" y="79" font-size="13" text-anchor="middle">230 V</text>
          <text class="texte" x="326" y="79" font-size="13" text-anchor="middle">Pompe</text>
          <text class="accent" x="98" y="58" font-size="13" text-anchor="middle">A</text>
          <text class="accent" x="182" y="58" font-size="13" text-anchor="middle">B</text>
          <text class="accent" x="262" y="58" font-size="13" text-anchor="middle">C</text>
          <text class="texte" x="98" y="104" font-size="13" text-anchor="middle">40 m</text>
          <text class="texte" x="98" y="121" font-size="13" text-anchor="middle">6 mm²</text>
          <text class="texte" x="182" y="104" font-size="13" text-anchor="middle">20 m</text>
          <text class="texte" x="182" y="121" font-size="13" text-anchor="middle">2,5 mm²</text>
          <text class="texte" x="262" y="104" font-size="13" text-anchor="middle">10 m</text>
          <text class="texte" x="262" y="121" font-size="13" text-anchor="middle">1,5 mm²</text>
          <text class="texte-doux" x="180" y="30" font-size="13" text-anchor="middle">16 A dans les trois tronçons</text>
        </svg>`,
      caption: 'Le même courant traverse les trois tronçons : leurs résistances s\'additionnent.'
    },
    tasks: [
      'Écrire les trois sections en m², avec une puissance de 10.',
      'Calculer la résistance de chaque tronçon avec $R = \\dfrac{\\rho \\times L}{S}$, en Ω puis en mΩ.',
      'Calculer la résistance totale, puis la chute de tension avec $U = R \\times I$.',
      'Exprimer cette chute en pourcentage de 230 V et conclure par rapport au cahier des charges.'
    ],
    solutions: [
      '1 mm² vaut $10^{-6}$ m² :$$\\begin{aligned} S_A &= 6 \\times 10^{-6}\\ \\text{m}^2 \\\\[4pt] S_B &= 2{,}5 \\times 10^{-6}\\ \\text{m}^2 \\\\[4pt] S_C &= 1{,}5 \\times 10^{-6}\\ \\text{m}^2 \\end{aligned}$$',
      'Tronçon A :$$R_A = \\dfrac{1{,}7 \\times 10^{-8} \\times 40}{6 \\times 10^{-6}} \\approx 0{,}113\\ \\Omega$$Tronçon B :$$R_B = \\dfrac{1{,}7 \\times 10^{-8} \\times 20}{2{,}5 \\times 10^{-6}} = 0{,}136\\ \\Omega$$Tronçon C :$$R_C = \\dfrac{1{,}7 \\times 10^{-8} \\times 10}{1{,}5 \\times 10^{-6}} \\approx 0{,}113\\ \\Omega$$Soit 113 mΩ, 136 mΩ et 113 mΩ.',
      'Les tronçons se suivent, donc les résistances s\'additionnent :$$R = 0{,}113 + 0{,}136 + 0{,}113 \\approx 0{,}363\\ \\Omega$$Chute de tension :$$U = 0{,}363 \\times 16 \\approx 5{,}8\\ \\text{V}$$',
      'Part de la tension d\'alimentation :$$\\dfrac{5{,}8}{230} \\times 100 \\approx 2{,}5\\ \\%$$La chute de tension est inférieure à 3 % : le cahier des charges est respecté.'
    ],
    finalAnswer: 'La résistance totale est de 363 mΩ environ. La chute de tension vaut 5,8 V, soit 2,5 % : elle est acceptable. Le tronçon B est le plus résistant : c\'est lui qu\'il faudrait grossir en premier pour gagner de la marge.'
  }
});
