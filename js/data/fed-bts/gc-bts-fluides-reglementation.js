/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-fluides-reglementation.js
   Génie climatique : fluides frigorigènes, impact et réglementation
   Textes de référence : règlement (UE) 2024/573, règlement d'exécution
   (UE) 2024/2215, code de l'environnement (articles R. 543-75 et suivants),
   arrêtés du 29 février 2016 et du 21 novembre 2025.
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-fluides-reglementation',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Fluides frigorigènes et réglementation',
  subtitle: 'GWP, tonnes équivalent CO₂, règlement F-Gaz, attestations et traçabilité',
  keywords: ['Fluide frigorigène', 'GWP', 'Tonne équivalent CO₂', 'Règlement F-Gaz', 'Attestation d\'aptitude', 'Attestation de capacité', 'TEWI'],

  cours: {
    intro: 'Un boucher appelle : sa chambre froide de 2012 ne descend plus en température. Elle contient du R404A. Le technicien trouve la fuite, la répare et doit remettre 3 kg de fluide.<br/><br/>Il ne peut pourtant pas ouvrir une bouteille neuve de R404A : le règlement européen l\'interdit pour cet entretien. Connaître les fluides et leurs règles fait partie du métier, autant que savoir braser.',
    principe: 'Un fluide frigorigène qui s\'échappe agit sur l\'environnement de deux façons. L\'<strong>ODP</strong> mesure son effet sur la couche d\'ozone. Le <strong>GWP</strong>, ou PRP en français, mesure son effet de serre : c\'est le nombre de kilogrammes de CO₂ qui auraient le même effet que 1 kg de ce fluide.<br/><br/><strong>Les familles.</strong> Les CFC et les HCFC contiennent du chlore : ils détruisent l\'ozone et ne sont plus utilisés dans les machines neuves. Les HFC (R134a, R32, R410A) ont un ODP nul, mais souvent un fort GWP. Les HFO (R1234yf) ont un GWP très faible. Les fluides naturels sont le CO₂ (R744), l\'ammoniac (R717) et les hydrocarbures comme le propane (R290).<br/><br/><strong>Aucun fluide n\'est parfait.</strong> Le propane est très inflammable, le R32 et les HFO le sont faiblement, l\'ammoniac est toxique, le CO₂ travaille à très haute pression.<br/><br/><strong>Le règlement F-Gaz (UE) 2024/573</strong> réduit les émissions par quatre moyens : des quotas de HFC qui diminuent jusqu\'à zéro en 2050, des interdictions de vente pour certains appareils neufs, des limites pour l\'entretien des machines existantes, et l\'obligation d\'éviter, de chercher et de réparer les fuites.<br/><br/><strong>Le bon critère n\'est pas la masse seule.</strong> La plupart des seuils sont en <strong>tonnes équivalent CO₂</strong> : la masse multipliée par le GWP.',
    diagram: {
      title: 'Le GWP des fluides courants',
      svg: `
        <svg viewBox="0 0 360 282" role="img" aria-labelledby="fr-t fr-d">
          <title id="fr-t">GWP de huit fluides frigorigènes</title>
          <desc id="fr-d">Barres horizontales. R404A : 3 922. R410A : 2 088. R407C : 1 774. R134a : 1 430. R32 : 675. R454B : 465. R744, le CO₂ : 1. R290, le propane : 0,02. Un trait pointillé marque la valeur 2 500 : seul le R404A la dépasse.</desc>
          <path class="axe" d="M84 34V268"/>
          <path class="pointille" d="M209 26V66"/>
          <rect class="chaud" x="84" y="40" width="196" height="16"/>
          <rect class="trait" x="84" y="69" width="104.400" height="16"/>
          <rect class="trait" x="84" y="98" width="88.700" height="16"/>
          <rect class="trait" x="84" y="127" width="71.500" height="16"/>
          <rect class="trait" x="84" y="156" width="33.800" height="16"/>
          <rect class="trait" x="84" y="185" width="23.300" height="16"/>
          <path class="froid" d="M84 214V230M84 243V259"/>
          <text class="texte" x="76" y="53" font-size="13" text-anchor="end">R404A</text>
          <text class="texte" x="76" y="82" font-size="13" text-anchor="end">R410A</text>
          <text class="texte" x="76" y="111" font-size="13" text-anchor="end">R407C</text>
          <text class="texte" x="76" y="140" font-size="13" text-anchor="end">R134a</text>
          <text class="texte" x="76" y="169" font-size="13" text-anchor="end">R32</text>
          <text class="texte" x="76" y="198" font-size="13" text-anchor="end">R454B</text>
          <text class="texte" x="76" y="227" font-size="13" text-anchor="end">R744</text>
          <text class="texte" x="76" y="256" font-size="13" text-anchor="end">R290</text>
          <text class="texte" x="288" y="53" font-size="13">3 922</text>
          <text class="texte" x="196" y="82" font-size="13">2 088</text>
          <text class="texte" x="181" y="111" font-size="13">1 774</text>
          <text class="texte" x="164" y="140" font-size="13">1 430</text>
          <text class="texte" x="126" y="169" font-size="13">675</text>
          <text class="texte" x="115" y="198" font-size="13">465</text>
          <text class="texte" x="93" y="227" font-size="13">1 (CO₂, la référence)</text>
          <text class="texte" x="93" y="256" font-size="13">0,02 (propane)</text>
          <text class="accent" x="209" y="18" font-size="13" text-anchor="middle">seuil 2 500</text>
        </svg>`,
      caption: 'GWP des fluides, donnés ou calculés avec les valeurs du règlement (UE) 2024/573. Au-dessus de 2 500, le fluide neuf est interdit pour l\'entretien courant des machines.'
    },
    definitions: [
      { term: 'GWP (PRP)', def: 'Potentiel de réchauffement planétaire : effet de serre de 1 kg de fluide rejeté, comparé à celui de 1 kg de CO₂, sur 100 ans. Il n\'a pas d\'unité.' },
      { term: 'Tonne équivalent CO₂', def: 'Masse de fluide, en tonnes, multipliée par son GWP. Elle permet de comparer des machines qui n\'ont pas le même fluide.' },
      { term: 'HFC et HFO', def: 'Fluides fluorés de synthèse sans chlore. Les HFC ont souvent un GWP élevé. Les HFO se dégradent vite dans l\'air, d\'où leur GWP très faible.' },
      { term: 'TEWI', def: 'Bilan des émissions d\'une machine sur toute sa vie : fuites, pertes au démontage et CO₂ de l\'électricité consommée.' },
      { term: 'Attestation d\'aptitude', def: 'Elle concerne une <strong>personne</strong>. Elle prouve, après une évaluation, que le technicien sait manipuler les fluides de sa catégorie. Les catégories européennes (A1, A2, B, C, D, E) remplacent les anciennes catégories I à IV. Les règles changent au 1er janvier 2027 : vérifie la version en vigueur du texte.' },
      { term: 'Attestation de capacité', def: 'Elle concerne une <strong>entreprise</strong>. Un organisme agréé la délivre si le personnel est attesté et si l\'outillage convient. Elle est valable 5 ans au plus.' },
      { term: 'Fiche d\'intervention', def: 'Document rempli à chaque manipulation de fluide : opérateur, équipement, nature de l\'opération, masses chargées et récupérées, destination du fluide récupéré.' }
    ],
    formulas: [
      { tex: 'T_{\\text{CO₂}} = \\dfrac{m \\times GWP}{1000}', legende: '$T_{\\text{CO₂}}$ : charge de la machine (tonnes équivalent CO₂)<br/>$m$ : masse de fluide (kg)<br/>$GWP$ : potentiel de réchauffement planétaire du fluide' },
      { tex: 'GWP_{\\text{mélange}} = w_1 \\, GWP_1 + w_2 \\, GWP_2 + \\dots', legende: '$w_1$, $w_2$ : parts de chaque composant <strong>en masse</strong>, en nombre décimal (leur somme vaut 1)<br/>$GWP_1$, $GWP_2$ : GWP de chaque composant' },
      { tex: '\\begin{aligned} TEWI &= GWP \\times m \\times f \\times n \\\\[4pt] &+ GWP \\times m \\times (1 - \\alpha) \\\\[4pt] &+ n \\times E \\times A \\end{aligned}', legende: '$TEWI$ : émissions sur la vie de la machine (kg équivalent CO₂)<br/>$f$ : part de la charge perdue chaque année ; $n$ : durée de vie (années)<br/>$\\alpha$ : part du fluide récupérée au démontage<br/>$E$ : consommation électrique (kWh/an) ; $A$ : émission de l\'électricité (kg CO₂/kWh)' }
    ],
    method: {
      title: 'Vérifier ce que l\'on a le droit de faire sur une machine',
      steps: [
        'Lire la plaque signalétique : fluide, masse de fluide, tonnes équivalent CO₂. Ajouter les compléments de charge notés sur les fiches d\'intervention.',
        'Vérifier le GWP du fluide et recalculer la charge en tonnes équivalent CO₂.',
        'Comparer le GWP aux limites d\'entretien : à 2 500 et plus, le fluide neuf est interdit, sauf cas particuliers.',
        'Vérifier que l\'entreprise a son attestation de capacité et que l\'intervenant a l\'attestation d\'aptitude de la bonne catégorie.',
        'Récupérer le fluide, ne jamais le rejeter dans l\'air, et peser tout ce qui entre et tout ce qui sort.',
        'Remplir la fiche d\'intervention et suivre le fluide usagé jusqu\'à son traitement avec un bordereau électronique.'
      ]
    },
    example: {
      statement: 'Une boulangerie remplace son ancien climatiseur par un neuf de même puissance. L\'ancien contient 2,4 kg de R410A (GWP 2 088). Le neuf contient 1,7 kg de R32 (GWP 675).<br/><br/>Comparer les deux charges en tonnes équivalent CO₂.',
      steps: [
        'Charge de l\'ancien climatiseur :$$\\begin{aligned} T_1 &= \\dfrac{m \\times GWP}{1000} \\\\[8pt] T_1 &= \\dfrac{2{,}4 \\times 2088}{1000} = 5{,}01\\ \\text{t éq. CO₂} \\end{aligned}$$',
        'Charge du neuf :$$T_2 = \\dfrac{1{,}7 \\times 675}{1000} = 1{,}15\\ \\text{t éq. CO₂}$$',
        'Réduction :$$\\dfrac{5{,}01 - 1{,}15}{5{,}01} \\times 100 = 77\\ \\%$$'
      ],
      answer: 'La charge du climatiseur au R32 a un effet de serre 77 % plus faible en cas de rejet total : il y a moins de fluide et son GWP est plus petit. En contrepartie, le R32 est faiblement inflammable et impose des précautions de pose.'
    },
    piege: '<strong>Confondre les deux « A1 » et les deux attestations.</strong> La classe de sécurité A1 désigne un fluide peu toxique et sans propagation de flamme, comme le R410A. La catégorie A1 d\'une attestation désigne un technicien formé aux fluides fluorés <strong>et</strong> aux hydrocarbures, sans limite de charge.<br/><br/>De même, l\'attestation d\'aptitude suit la personne et l\'attestation de capacité appartient à l\'entreprise. Pour intervenir, il faut les deux.',
    recap: [
      'Le GWP compare l\'effet de serre de 1 kg de fluide à celui de 1 kg de CO₂ ; l\'ODP concerne la couche d\'ozone.',
      'La charge en tonnes équivalent CO₂ est la masse en kg multipliée par le GWP, divisée par 1 000.',
      'Le règlement (UE) 2024/573 réduit les quotas de HFC jusqu\'à zéro en 2050 et interdit l\'entretien courant avec un fluide neuf de GWP 2 500 ou plus.',
      'L\'aptitude concerne la personne, la capacité concerne l\'entreprise.',
      'Le fluide n\'est jamais rejeté volontairement : il est récupéré, pesé, tracé, puis recyclé, régénéré ou détruit.'
    ]
  },

  quiz: [
    {
      q: 'Le R32 a un GWP de 675. Que signifie cette valeur ?',
      options: [
        '1 kg de R32 détruit autant d\'ozone que 675 kg de CO₂',
        '675 kg de R32 ont le même effet de serre que 1 kg de CO₂',
        '1 kg de R32 a le même effet de serre que 675 kg de CO₂',
        '1 kg de R32 produit 675 kg de CO₂ quand il s\'évapore'
      ],
      answer: 2,
      correction: 'Le GWP compare l\'effet de serre de masses égales. Il ne concerne pas l\'ozone : c\'est le rôle de l\'ODP, qui est nul pour le R32. Le fluide ne se transforme pas en CO₂ dans la machine.'
    },
    {
      q: 'Une pompe à chaleur contient 4 kg de R410A, de GWP 2 088. Quelle est sa charge ?',
      options: ['522 t éq. CO₂', '8,4 t éq. CO₂', '8 352 t éq. CO₂', '2,1 t éq. CO₂'],
      answer: 1,
      correction: '$$\\dfrac{4 \\times 2088}{1000} = 8{,}4\\ \\text{t éq. CO₂}$$La valeur 8 352 est en kilogrammes : il faut diviser par 1 000 pour obtenir des tonnes.'
    },
    {
      q: 'Une machine de réfrigération commerciale de 2012 contient du R404A (GWP 3 922). Après la réparation d\'une fuite, avec quoi peut-on refaire l\'appoint en 2027 ?',
      options: [
        'Avec du R404A neuf, si l\'appoint reste sous 5 kg',
        'Avec du R404A neuf, si l\'entreprise a son attestation',
        'Avec du R32, car il se mélange sans risque au R404A',
        'Avec du R404A régénéré, dans un emballage étiqueté'
      ],
      answer: 3,
      correction: 'Le fluide neuf de GWP 2 500 ou plus est interdit pour cet entretien, quelle que soit la quantité. Le fluide régénéré reste admis pour les machines existantes jusqu\'au 1er janvier 2030. On ne mélange jamais deux fluides dans un circuit.'
    },
    {
      q: 'Une entreprise a son attestation de capacité. Un nouvel employé, sans attestation d\'aptitude, peut-il charger seul une machine au R410A ?',
      options: [
        'Non, la personne qui manipule doit avoir son attestation d\'aptitude',
        'Oui, car l\'attestation de l\'entreprise couvre tous ses employés',
        'Oui, si la machine contient moins de 5 tonnes équivalent CO₂',
        'Non, sauf si le client signe une décharge avant l\'intervention'
      ],
      answer: 0,
      correction: 'L\'attestation de capacité concerne l\'entreprise et l\'attestation d\'aptitude concerne la personne. Les deux sont nécessaires. Ni la taille de la machine ni l\'accord du client ne remplacent la formation.'
    },
    {
      q: 'Pourquoi les seuils du règlement sont-ils surtout exprimés en tonnes équivalent CO₂ plutôt qu\'en kilogrammes ?',
      options: [
        'Parce que la masse de fluide est impossible à mesurer sur place',
        'Parce que la tonne est l\'unité légale des charges de fluide',
        'Pour tenir compte à la fois de la masse et de l\'effet de serre du fluide',
        'Pour tenir compte de l\'électricité consommée par la machine chaque année'
      ],
      answer: 2,
      correction: 'À masse égale, 1 kg de R404A a un effet de serre près de six fois plus fort que 1 kg de R32. L\'électricité consommée n\'entre pas dans ce calcul : elle est prise en compte dans le TEWI.'
    },
    {
      q: 'Un mélange contient, en masse, 50 % d\'un fluide de GWP 600 et 50 % d\'un fluide de GWP 200. Quel est son GWP ?',
      options: ['400', '800', '120 000', '3'],
      answer: 0,
      correction: 'On pondère chaque GWP par sa part en masse :$$0{,}5 \\times 600 + 0{,}5 \\times 200 = 400$$Additionner sans pondérer donne 800, plus que chacun des deux composants, ce qui est impossible.'
    },
    {
      q: 'On remplace une machine au R410A par une machine au propane de même efficacité. Quel risque nouveau faut-il traiter en priorité ?',
      options: [
        'La destruction de la couche d\'ozone par le propane',
        'L\'inflammabilité du propane en cas de fuite',
        'Un effet de serre plus fort en cas de fuite',
        'Une température d\'évaporation impossible à régler'
      ],
      answer: 1,
      correction: 'Le propane (R290) a un GWP presque nul et un ODP nul, mais il est très inflammable. La quantité de fluide, la ventilation, l\'absence d\'étincelle et l\'outillage doivent être adaptés.'
    },
    {
      q: 'Un technicien vide le circuit d\'une machine qui part à la ferraille. Que fait-il du fluide ?',
      options: [
        'Il le laisse s\'échapper lentement, à l\'extérieur du bâtiment',
        'Il le laisse dans la machine, que le ferrailleur videra lui-même',
        'Il le mélange aux autres fluides usagés dans une seule bouteille',
        'Il le récupère, le pèse et le fait suivre jusqu\'à son traitement'
      ],
      answer: 3,
      correction: 'Le fluide doit être récupéré par une personne attestée avant la mise au rebut, puis tracé. Le rejet volontaire est interdit. Mélanger des fluides différents empêche leur recyclage.'
    },
    {
      q: 'Le TEWI d\'une pompe à chaleur est dominé par l\'électricité consommée. Que faut-il en conclure ?',
      options: [
        'Que la recherche de fuites ne sert à rien sur cette machine',
        'Que le choix du fluide est sans effet sur le climat',
        'Que l\'efficacité de la machine compte beaucoup, en plus des fuites',
        'Que la machine doit être arrêtée le plus souvent possible'
      ],
      answer: 2,
      correction: 'Le TEWI additionne les émissions directes, dues au fluide, et indirectes, dues à l\'électricité. Une machine peu efficace pollue même avec un bon fluide. Une fuite agit deux fois : elle rejette du fluide et fait baisser l\'efficacité.'
    }
  ],

  exercices: [
    {
      titre: 'Charge en tonnes équivalent CO₂',
      source: null,
      generate() {
        const c = pick([
          { t: 'la chambre froide d\'un restaurant', f: 'R404A', g: 3922, m: [25, 70] },
          { t: 'la pompe à chaleur d\'une médiathèque', f: 'R410A', g: 2088, m: [60, 180] },
          { t: 'le groupe d\'eau glacée d\'un hôpital', f: 'R134a', g: 1430, m: [400, 950] },
          { t: 'le climatiseur d\'une salle informatique', f: 'R32', g: 675, m: [15, 60] }
        ]);
        const usine = rand(c.m[0], c.m[1]) / 10;
        const comp = Math.max(0.3, parseFloat((usine * randFloat(0.12, 0.25, 2)).toFixed(1)));
        const m = parseFloat((usine + comp).toFixed(1));
        const t = parseFloat((m * c.g / 1000).toFixed(1));
        return {
          statement: `Mehdi met à jour le dossier de ${c.t}. La plaque indique une charge d'usine de ${nb(usine, 1)} kg de ${c.f}. La fiche de mise en service signale un complément de ${nb(comp, 1)} kg, ajouté à cause de la longueur des tuyauteries.<br/><br/>Le GWP du ${c.f} est de ${nb(c.g)}. Mehdi doit inscrire la charge totale sur l'étiquette de la machine.<br/><br/><strong>Quelle est la charge totale, en tonnes équivalent CO₂, arrondie au dixième ?</strong>`,
          answer: t, tolerance: Math.max(0.06, 0.006 * t), unit: 't éq. CO₂',
          pieges: [usine * c.g / 1000, m * c.g, c.g / m],
          hint: 'Additionne d\'abord toutes les masses de fluide. Le produit de la masse en kg par le GWP donne des kilogrammes équivalent CO₂ : il reste à passer en tonnes.',
          solution: [
            `Masse totale de fluide :$$m = ${fr(usine, 1)} + ${fr(comp, 1)} = ${fr(m, 1)}\\ \\text{kg}$$`,
            `Charge en tonnes équivalent CO₂ :$$\\begin{aligned} T &= \\dfrac{m \\times GWP}{1000} \\\\[8pt] T &= \\dfrac{${fr(m, 1)} \\times ${c.g}}{1000} \\\\[8pt] T &= ${fr(t, 1)}\\ \\text{t éq. CO₂} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'GWP d\'un mélange',
      source: null,
      generate() {
        const c = pick([
          { a: 'R32', ga: 675, b: 'R125', gb: 3500, w: 'Un fabricant étudie un mélange pour des pompes à chaleur.' },
          { a: 'R32', ga: 675, b: 'R134a', gb: 1430, w: 'Un laboratoire analyse une bouteille de fluide récupéré, où deux fluides ont été mélangés par erreur.' },
          { a: 'R125', ga: 3500, b: 'R134a', gb: 1430, w: 'Un ingénieur compare des mélanges non inflammables pour des vitrines réfrigérées.' }
        ]);
        let pa, pb, g;
        do {
          pa = rand(15, 85); pb = 100 - pa;
          g = Math.round((pa * c.ga + pb * c.gb) / 100);
        } while (Math.abs(pa - 50) < 6);
        return {
          statement: `${c.w} Il contient, en masse, ${pa} % de ${c.a} (GWP ${nb(c.ga)}) et ${pb} % de ${c.b} (GWP ${nb(c.gb)}).<br/><br/>Le règlement européen fixe la méthode : chaque composant compte selon sa part en masse.<br/><br/><strong>Quel est le GWP de ce mélange, arrondi à l'unité ?</strong>`,
          answer: g, tolerance: 3, unit: '',
          pieges: [(c.ga + c.gb) / 2, (pb * c.ga + pa * c.gb) / 100, c.ga + c.gb],
          hint: 'Écris chaque pourcentage sous forme décimale. Le résultat doit tomber entre les deux GWP, plus près de celui du composant le plus présent.',
          solution: [
            `On pondère chaque GWP par la part en masse :$$\\begin{aligned} GWP &= w_1 \\, GWP_1 + w_2 \\, GWP_2 \\\\[4pt] GWP &= ${fr(pa / 100, 2)} \\times ${c.ga} + ${fr(pb / 100, 2)} \\times ${c.gb} \\\\[4pt] GWP &= ${g} \\end{aligned}$$`,
            `Vérification : le résultat est bien compris entre ${nb(Math.min(c.ga, c.gb))} et ${nb(Math.max(c.ga, c.gb))}.`
          ]
        };
      }
    },
    {
      titre: 'Remplacer une machine : quel gain ?',
      source: null,
      generate() {
        const c = pick([
          { t: 'les vitrines d\'une supérette', f1: 'R404A', g1: 3922, f2: 'R455A', g2: 148, m: [80, 200] },
          { t: 'la climatisation d\'un cabinet d\'architectes', f1: 'R410A', g1: 2088, f2: 'R32', g2: 675, m: [40, 110] },
          { t: 'la pompe à chaleur d\'une école', f1: 'R407C', g1: 1774, f2: 'R454B', g2: 465, m: [90, 220] }
        ]);
        const m1 = rand(c.m[0], c.m[1]) / 10;
        const m2 = parseFloat((m1 * randFloat(0.65, 0.88, 2)).toFixed(1));
        const t1 = parseFloat((m1 * c.g1 / 1000).toFixed(2)), t2 = parseFloat((m2 * c.g2 / 1000).toFixed(2));
        const r = Math.round(100 * (t1 - t2) / t1);
        return {
          statement: `Une entreprise remplace la machine qui assure ${c.t}. L'ancienne contient ${nb(m1, 1)} kg de ${c.f1} (GWP ${nb(c.g1)}). La nouvelle, de même puissance, contient ${nb(m2, 1)} kg de ${c.f2} (GWP ${nb(c.g2)}).<br/><br/>Le client veut afficher le gain pour le climat si toute la charge venait à s'échapper.<br/><br/><strong>De combien l'effet de serre de la charge diminue-t-il, en %, arrondi à l'unité ?</strong>`,
          answer: r, tolerance: 1.2, unit: '%',
          pieges: [100 * (1 - m2 / m1), 100 * (1 - c.g2 / c.g1), 100 * t2 / t1].filter(x => Math.abs(x - r) > 1.3),
          hint: 'Calcule la charge de chaque machine en tonnes équivalent CO₂ : la masse et le GWP changent tous les deux. Rapporte ensuite la baisse à l\'ancienne valeur.',
          solution: [
            `Ancienne machine :$$T_1 = \\dfrac{${fr(m1, 1)} \\times ${c.g1}}{1000} = ${fr(t1, 2)}\\ \\text{t éq. CO₂}$$`,
            `Nouvelle machine :$$T_2 = \\dfrac{${fr(m2, 1)} \\times ${c.g2}}{1000} = ${fr(t2, 2)}\\ \\text{t éq. CO₂}$$`,
            `Diminution :$$\\begin{aligned} \\dfrac{T_1 - T_2}{T_1} \\times 100 &= \\dfrac{${fr(t1, 2)} - ${fr(t2, 2)}}{${fr(t1, 2)}} \\times 100 \\\\[8pt] &= ${r}\\ \\% \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Le TEWI d\'une pompe à chaleur de piscine',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'La pompe à chaleur d\'une piscine déshumidifie l\'air des bassins. Elle contient 9,5 kg de R410A. Elle perd 3 % de sa charge par an et doit servir 20 ans. Au démontage, 75 % du fluide sera récupéré. Elle consomme 120 000 kWh par an et l\'électricité émet 0,13 kg de CO₂ par kWh.<br/><br/>On prend 2 088 pour le GWP du R410A, la valeur du règlement européen.<br/><br/><strong>1. À quoi sert le TEWI ?<br/>2. Calcule ses trois termes, puis leur somme.<br/>3. Quelle part représente le fluide ? Pourquoi soigner quand même l\'étanchéité ?</strong>',
      correction: [
        '<strong>1.</strong> Le TEWI estime l\'effet total de la machine sur le climat pendant toute sa vie : fluide perdu et électricité consommée.',
        '<strong>2.</strong> Fuites en service :$$2088 \\times 9{,}5 \\times 0{,}03 \\times 20 = 11\\,902\\ \\text{kg}$$Pertes au démontage :$$2088 \\times 9{,}5 \\times (1 - 0{,}75) = 4\\,959\\ \\text{kg}$$Électricité :$$20 \\times 120\\,000 \\times 0{,}13 = 312\\,000\\ \\text{kg}$$Somme :$$TEWI = 328\\,861\\ \\text{kg éq. CO₂}$$soit environ 329 tonnes.',
        '<strong>3.</strong> Part du fluide :$$\\dfrac{11\\,902 + 4\\,959}{328\\,861} \\times 100 = 5\\ \\%$$Cette part est faible ici, mais elle représente près de 17 tonnes équivalent CO₂ pour moins de 10 kg de fluide. De plus, une machine qui manque de fluide consomme davantage : la fuite augmente aussi le troisième terme.'
      ]
    },
    {
      titre: 'Deux groupes d\'eau glacée pour un musée',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'Pour un musée, le bureau d\'études avait choisi deux groupes d\'eau glacée. L\'entreprise en propose deux autres, de puissance comparable. Les quatre machines contiennent du R410A (GWP 2 088).<br/><br/><table><tr><th>Choix</th><th>Prix</th><th>ESEER</th><th>Fluide</th></tr><tr><td>Bureau d\'études</td><td>107 700 €</td><td>4,28</td><td>2 × 30 kg</td></tr><tr><td>Entreprise</td><td>109 500 €</td><td>4,40</td><td>15,4 kg + 20,2 kg</td></tr></table><br/>L\'ESEER est l\'efficacité moyenne de la machine sur une saison.<br/><br/><strong>1. Calcule la charge totale de chaque solution, en tonnes équivalent CO₂.<br/>2. Donne deux arguments environnementaux en faveur du choix de l\'entreprise.<br/>3. Quel argument le client pourrait-il opposer ?</strong>',
      correction: [
        '<strong>1.</strong> Bureau d\'études :$$T_1 = \\dfrac{60 \\times 2088}{1000} = 125{,}3\\ \\text{t éq. CO₂}$$Entreprise :$$T_2 = \\dfrac{(15{,}4 + 20{,}2) \\times 2088}{1000} = 74{,}3\\ \\text{t éq. CO₂}$$',
        '<strong>2.</strong> L\'efficacité saisonnière est meilleure : pour le même froid, la machine consomme moins d\'électricité. La charge de fluide est plus faible : en cas de fuite totale, l\'effet de serre baisse d\'environ 41 %.',
        '<strong>3.</strong> Le prix est plus élevé de 1 800 €. L\'écart est faible par rapport au prix des machines, et l\'économie d\'électricité le compense en partie.'
      ]
    },
    {
      titre: 'Qui a le droit d\'intervenir ?',
      type: 'libre',
      source: null,
      enonce: 'Les catégories d\'attestation d\'aptitude sont définies au niveau européen. La catégorie A1 couvre toutes les opérations sur les fluides fluorés et les hydrocarbures, sans limite de charge. La catégorie A2 couvre les mêmes opérations sur des équipements de moins de 3 kg, ou de moins de 6 kg s\'ils sont hermétiquement scellés et étiquetés comme tels. La catégorie B concerne le CO₂ et la catégorie C l\'ammoniac. La catégorie E permet le contrôle d\'étanchéité sans intervention sur le circuit.<br/><br/><strong>Pour chaque situation, indique si la personne peut intervenir et justifie.<br/>1. Léa (A2) charge un climatiseur bi-bloc contenant 1,8 kg de R32.<br/>2. Omar (A2) récupère le fluide d\'un groupe non scellé contenant 7 kg de R134a.<br/>3. Jade (A1) ouvre le circuit au CO₂ d\'un supermarché.<br/>4. Paul (E) remplace un détendeur sur une machine au R410A.</strong>',
      correction: [
        '<strong>1. Oui.</strong> Le R32 est un fluide fluoré et la charge est inférieure à 3 kg.',
        '<strong>2. Non.</strong> Avec 7 kg dans un équipement non scellé, la limite de 3 kg est dépassée. Il faut la catégorie A1.',
        '<strong>3. Non.</strong> L\'absence de limite de charge de la catégorie A1 ne s\'étend pas au CO₂. Il faut la catégorie B.',
        '<strong>4. Non.</strong> Remplacer un détendeur oblige à ouvrir le circuit. La catégorie E se limite au contrôle d\'étanchéité sans accès au circuit.',
        'Dans tous les cas, l\'entreprise doit aussi posséder son attestation de capacité pour l\'activité concernée.'
      ]
    }
  ],

  probleme: {
    context: 'Un supermarché exploite une centrale frigorifique de 2014. Elle contient 28 kg de R404A (GWP 3 922). Chaque année, elle perd 8 % de sa charge et consomme 62 000 kWh.<br/><br/>Le directeur hésite. Il peut la garder encore 10 ans, ou la remplacer par une centrale au CO₂ (R744, GWP 1). Celle-ci contiendrait 45 kg de fluide, perdrait aussi 8 % par an et consommerait 66 000 kWh par an.<br/><br/>Pour les deux machines, 90 % du fluide serait récupéré au démontage. On prend 0,06 kg de CO₂ par kWh d\'électricité.',
    tasks: [
      'Calculer la charge de la centrale actuelle en tonnes équivalent CO₂, puis la masse de fluide perdue chaque année.',
      'Un technicien propose de compléter la charge avec du R404A neuf. Que lui répondre ?',
      'Calculer le TEWI de la centrale actuelle sur 10 ans.',
      'Calculer le TEWI de la centrale au CO₂ sur 10 ans et la réduction obtenue.',
      'La nouvelle centrale consomme plus d\'électricité et contient plus de fluide. Expliquer pourquoi son bilan reste meilleur, et citer un point de vigilance.'
    ],
    solutions: [
      'Charge de la centrale :$$T = \\dfrac{28 \\times 3922}{1000} = 109{,}8\\ \\text{t éq. CO₂}$$Masse perdue chaque année :$$28 \\times 0{,}08 = 2{,}24\\ \\text{kg/an}$$',
      'Le GWP du R404A dépasse 2 500. Le fluide neuf est donc interdit pour l\'entretien de cette machine de réfrigération. Seul un fluide régénéré, dans un emballage étiqueté, ou recyclé dans les conditions du règlement, reste admis jusqu\'au 1er janvier 2030. Et surtout, on répare la fuite avant toute recharge.',
      'Fuites en service :$$3922 \\times 28 \\times 0{,}08 \\times 10 = 87\\,853\\ \\text{kg}$$Démontage :$$3922 \\times 28 \\times (1 - 0{,}9) = 10\\,982\\ \\text{kg}$$Électricité :$$10 \\times 62\\,000 \\times 0{,}06 = 37\\,200\\ \\text{kg}$$Somme :$$TEWI_1 = 136\\,035\\ \\text{kg éq. CO₂}$$',
      'Fuites en service :$$1 \\times 45 \\times 0{,}08 \\times 10 = 36\\ \\text{kg}$$Démontage :$$1 \\times 45 \\times (1 - 0{,}9) = 4{,}5\\ \\text{kg}$$Électricité :$$10 \\times 66\\,000 \\times 0{,}06 = 39\\,600\\ \\text{kg}$$Somme :$$TEWI_2 = 39\\,641\\ \\text{kg éq. CO₂}$$Réduction :$$\\dfrac{136\\,035 - 39\\,641}{136\\,035} \\times 100 = 71\\ \\%$$',
      'Pour la centrale actuelle, le fluide représente près des trois quarts du bilan. Avec un GWP de 1, ce terme disparaît presque, ce qui dépasse largement la hausse de consommation, de 2 400 kg sur 10 ans.<br/><br/>Point de vigilance : le CO₂ travaille à très haute pression et une fuite dans un local fermé est dangereuse pour les personnes. Le personnel doit avoir l\'attestation d\'aptitude de la catégorie du CO₂.'
    ],
    finalAnswer: 'Sur 10 ans, la centrale au CO₂ réduit les émissions de 136 à 40 tonnes équivalent CO₂ environ, soit 71 % de moins. Garder l\'ancienne machine oblige aussi à trouver du R404A régénéré ou recyclé, admis jusqu\'au 1er janvier 2030 seulement.'
  }
});
