/* =========================================================
   Spark Learning – data/bts-prep/bts-prep-vecteurs.js
   Remise à niveau : vecteurs, forces et équilibre
   ========================================================= */

window.MODULES.push({
  id: 'bts-prep-vecteurs',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Vecteurs et géométrie',
  subtitle: 'Composantes, norme, résultante et équilibre des forces',
  keywords: ['Vecteur', 'Composante', 'Norme', 'Résultante', 'Équilibre', 'Produit scalaire', 'Travail d\'une force'],

  cours: {
    intro: 'Une centrale d\'air est suspendue à la charpente par deux câbles inclinés. Chaque câble tire vers le haut, mais aussi sur le côté. Quelle force chacun doit-il supporter ?<br/><br/>Un nombre seul ne suffit pas pour répondre : il faut aussi savoir dans quelle direction la force agit. C\'est le rôle des vecteurs.',
    principe: 'Un <strong>vecteur</strong> est une flèche. Il porte trois informations : une direction, un sens et une longueur, appelée <strong>norme</strong>. Une force, une vitesse ou un déplacement se représentent ainsi.<br/><br/><strong>Décomposer.</strong> Une force inclinée agit en même temps à l\'horizontale et à la verticale. Ces deux parts sont ses composantes. Avec la force, elles forment un triangle rectangle : le cosinus et le sinus permettent de les calculer.<br/><br/><strong>Additionner.</strong> On n\'additionne pas les longueurs des flèches, mais les composantes : les horizontales ensemble, les verticales ensemble. Une composante dirigée vers la gauche ou vers le bas est négative.<br/><br/><strong>Équilibre.</strong> Un objet immobile subit des forces dont la somme est nulle, à l\'horizontale comme à la verticale.',
    diagram: {
      title: 'Une force et ses deux composantes',
      svg: `
        <svg viewBox="0 0 360 260" role="img" aria-labelledby="pve-t pve-d">
          <title id="pve-t">Décomposition d'une force inclinée à 60°</title>
          <desc id="pve-d">Une force de 800 newtons part de l'origine, inclinée de 60° au-dessus de l'horizontale. Sa composante horizontale vaut 400 newtons, sa composante verticale 693 newtons. Des pointillés ferment le rectangle.</desc>
          <path class="axe" d="M100 220H340M100 220V14"/>
          <path class="pointille" d="M200 46.800V214M106 46.800H200"/>
          <path class="froid" d="M100 220L200 220M191.9 216.1L200 220L191.9 223.9M100 220L100 46.8M96.1 54.9L100 46.8L103.9 54.9"/>
          <path class="trait" d="M100 220L200 46.8M192.6 51.9L200 46.8L199.3 55.8"/>
          <path class="chaud" d="M134 220A34 34 0 0 0 117 190.600"/>
          <text class="accent" x="138" y="204" font-size="13">60°</text>
          <text class="accent" x="212" y="52" font-size="13">F = 800 N</text>
          <text class="texte" x="150" y="242" font-size="13" text-anchor="middle">Fx = 400 N</text>
          <text class="texte" x="90" y="138" font-size="13" text-anchor="end">Fy = 693 N</text>
          <text class="texte-doux" x="340" y="212" font-size="13" text-anchor="end">x</text>
          <text class="texte-doux" x="108" y="22" font-size="13">y</text>
        </svg>`,
      caption: 'La force de 800 N est la diagonale du rectangle formé par ses composantes : 400 N à l\'horizontale et 693 N à la verticale.'
    },
    definitions: [
      { term: 'Composantes d\'un vecteur', def: 'Les deux nombres qui donnent sa part horizontale et sa part verticale. On écrit $\\vec{F}\\,(F_x\\,;\\,F_y)$. Leur signe indique le sens.' },
      { term: 'Norme', def: 'Longueur du vecteur, toujours positive. Pour une force, c\'est son intensité en newtons. On la note $\\|\\vec{F}\\|$, ou simplement $F$.' },
      { term: 'Résultante', def: 'Force unique qui a le même effet que plusieurs forces réunies. C\'est leur somme vectorielle.' },
      { term: 'Équilibre', def: 'État d\'un objet immobile, qui ne tourne pas. La somme des forces est alors le vecteur nul : $\\sum F_x = 0$ et $\\sum F_y = 0$.' },
      { term: 'Vecteurs colinéaires', def: 'Vecteurs de même direction. Leurs composantes sont proportionnelles : $(2\\,;\\,4)$ et $(3\\,;\\,6)$ sont colinéaires.' },
      { term: 'Produit scalaire', def: 'Nombre obtenu à partir de deux vecteurs. Il est nul quand les vecteurs sont perpendiculaires, positif quand l\'angle est inférieur à 90° et négatif au-delà.' },
      { term: 'Travail d\'une force', def: 'Énergie transmise par une force pendant un déplacement, en joules. Seule la part de la force dirigée dans le sens du déplacement compte.' }
    ],
    formulas: [
      { tex: '\\begin{aligned} F_x &= F \\times \\cos\\theta \\\\[4pt] F_y &= F \\times \\sin\\theta \\end{aligned}', legende: '$F$ : norme de la force (N)<br/>$\\theta$ : angle mesuré depuis l\'horizontale<br/>Si l\'angle est donné depuis la verticale, le sinus et le cosinus sont échangés.' },
      { tex: 'F = \\sqrt{F_x^2 + F_y^2}', legende: 'Norme à partir des composantes : c\'est le théorème de Pythagore' },
      { tex: '\\begin{aligned} R_x &= F_{1x} + F_{2x} \\\\[4pt] R_y &= F_{1y} + F_{2y} \\end{aligned}', legende: '$R_x$, $R_y$ : composantes de la résultante des forces $\\vec{F_1}$ et $\\vec{F_2}$' },
      { tex: '\\vec{u} \\cdot \\vec{v} = u_x v_x + u_y v_y', legende: 'Produit scalaire avec les composantes. On a aussi $\\vec{u} \\cdot \\vec{v} = u \\times v \\times \\cos\\theta$, où $\\theta$ est l\'angle entre les deux vecteurs.' },
      { tex: 'W = F \\times d \\times \\cos\\theta', legende: '$W$ : travail de la force (J)<br/>$F$ : force (N)<br/>$d$ : déplacement (m)<br/>$\\theta$ : angle entre la force et le déplacement' }
    ],
    method: {
      title: 'Calculer la résultante de plusieurs forces',
      steps: [
        'Faire un schéma, choisir un axe horizontal et un axe vertical, et fixer les sens positifs.',
        'Décomposer chaque force avec le cosinus et le sinus. Mettre un signe moins si elle va vers la gauche ou vers le bas.',
        'Additionner toutes les composantes horizontales, puis toutes les composantes verticales.',
        'Calculer la norme de la résultante avec le théorème de Pythagore.',
        'Comparer avec le schéma : le sens et l\'ordre de grandeur doivent correspondre.'
      ]
    },
    example: {
      statement: 'Deux câbles tirent sur un même crochet pour lever une unité extérieure. Le premier tire avec 800 N, à 60° au-dessus de l\'horizontale, vers la droite. Le second tire avec 600 N, à 60° au-dessus de l\'horizontale, vers la gauche.<br/><br/>Calculer la résultante des deux forces.',
      steps: [
        'Composantes du premier câble :$$\\begin{aligned} F_{1x} &= 800 \\times \\cos 60^\\circ = 400\\ \\text{N} \\\\[4pt] F_{1y} &= 800 \\times \\sin 60^\\circ \\approx 693\\ \\text{N} \\end{aligned}$$',
        'Composantes du second câble. Il tire vers la gauche, donc sa composante horizontale est négative :$$\\begin{aligned} F_{2x} &= -600 \\times \\cos 60^\\circ = -300\\ \\text{N} \\\\[4pt] F_{2y} &= 600 \\times \\sin 60^\\circ \\approx 520\\ \\text{N} \\end{aligned}$$',
        'Somme des composantes :$$\\begin{aligned} R_x &= 400 - 300 = 100\\ \\text{N} \\\\[4pt] R_y &= 693 + 520 = 1213\\ \\text{N} \\end{aligned}$$',
        'Norme de la résultante :$$R = \\sqrt{100^2 + 1213^2} \\approx 1217\\ \\text{N}$$',
        'Angle avec l\'horizontale :$$\\arctan\\!\\left(\\dfrac{1213}{100}\\right) \\approx 85{,}3^\\circ$$'
      ],
      answer: 'La résultante vaut environ 1 217 N. Elle est presque verticale et penche légèrement vers la droite, du côté du câble qui tire le plus.'
    },
    piege: '<strong>Additionner les normes.</strong> Dans l\'exemple, 800 + 600 donnerait 1 400 N, alors que la résultante est de 1 217 N. Une partie des deux forces se compense à l\'horizontale.<br/><br/>Les normes ne s\'ajoutent que si les deux forces ont la même direction et le même sens. Dans tous les autres cas, on passe par les composantes, avec leurs signes.',
    recap: [
      'Un vecteur a une direction, un sens et une norme.',
      'Une force inclinée se décompose avec le cosinus et le sinus de son angle.',
      'On additionne les composantes, jamais les normes, sauf si les forces ont même direction et même sens.',
      'À l\'équilibre, la somme des composantes est nulle sur chaque axe.',
      'Un produit scalaire nul indique deux vecteurs perpendiculaires. Une force perpendiculaire au déplacement ne travaille pas.'
    ]
  },

  quiz: [
    {
      q: 'Une force a pour composantes 3 kN à l\'horizontale et 4 kN à la verticale. Quelle est sa norme ?',
      options: ['7 kN', '5 kN', '25 kN', '1 kN'],
      answer: 1,
      correction: '$\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$ kN. La valeur 7 additionne les composantes, et 25 oublie la racine carrée.'
    },
    {
      q: 'Un tuyau exerce sur son support 200 N à l\'horizontale et 150 N à la verticale. Quelle force totale le support doit-il retenir ?',
      options: ['350 N', '175 N', '250 N', '50 N'],
      answer: 2,
      correction: 'Les deux forces sont perpendiculaires : $\\sqrt{200^2 + 150^2} = 250$ N. La valeur 350 N ne serait juste que si elles avaient la même direction et le même sens.'
    },
    {
      q: 'Un câble tire avec 500 N, à 30° au-dessus de l\'horizontale. Quelle est la composante verticale de cette force ?',
      options: ['433 N', '289 N', '500 N', '250 N'],
      answer: 3,
      correction: 'La composante verticale est en face de l\'angle : $500 \\times \\sin 30^\\circ = 250$ N. La valeur 433 N, avec le cosinus, est la composante horizontale.'
    },
    {
      q: 'Deux forces de 100 N s\'appliquent au même point, à 90° l\'une de l\'autre. Quelle est la norme de leur résultante ?',
      options: ['141 N', '200 N', '100 N', '0 N'],
      answer: 0,
      correction: '$\\sqrt{100^2 + 100^2} \\approx 141$ N. On obtiendrait 200 N avec deux forces de même sens, et 0 N avec deux forces de sens contraires.'
    },
    {
      q: 'Deux équipes tirent sur un chariot avec 600 N chacune, dans la même direction mais en sens contraires. Quelle est la résultante ?',
      options: ['1 200 N', '0 N', '600 N', '849 N'],
      answer: 1,
      correction: 'Les composantes sont opposées : $600 + (-600) = 0$. Le chariot reste immobile. La valeur 849 N correspondrait à deux forces perpendiculaires.'
    },
    {
      q: 'Quelle condition les forces doivent-elles respecter pour qu\'une unité suspendue reste immobile ?',
      options: [
        'Elles doivent toutes avoir la même norme',
        'Elles doivent être perpendiculaires deux à deux',
        'La somme de leurs normes doit être nulle',
        'Leur somme vectorielle doit être nulle'
      ],
      answer: 3,
      correction: 'Les composantes doivent se compenser sur chaque axe. La somme des normes ne peut pas être nulle, car une norme est toujours positive.'
    },
    {
      q: 'Une force de 400 N est dirigée à 150° de l\'axe horizontal. Quel est le signe de ses composantes ?',
      options: ['Horizontale négative, verticale positive', 'Horizontale positive, verticale négative', 'Les deux composantes sont positives', 'Les deux composantes sont négatives'],
      answer: 0,
      correction: 'À 150°, la flèche pointe vers la gauche et vers le haut. On le retrouve avec $\\cos 150^\\circ \\approx -0{,}87$ et $\\sin 150^\\circ = 0{,}5$.'
    },
    {
      q: 'Quel est le produit scalaire des vecteurs $\\vec{u}\\,(2\\,;\\,3)$ et $\\vec{v}\\,(4\\,;\\,-1)$ ?',
      options: ['$11$', '$8$', '$5$', '$-24$'],
      answer: 2,
      correction: '$2 \\times 4 + 3 \\times (-1) = 8 - 3 = 5$. La valeur 11 oublie le signe moins, et −24 multiplie les quatre nombres entre eux.'
    },
    {
      q: 'Sur un plan, deux gaines suivent les vecteurs $\\vec{u}\\,(1\\,;\\,3)$ et $\\vec{v}\\,(-3\\,;\\,1)$. Comment sont-elles l\'une par rapport à l\'autre ?',
      options: ['Parallèles', 'Perpendiculaires', 'À 45°', 'À 30°'],
      answer: 1,
      correction: 'Le produit scalaire vaut $1 \\times (-3) + 3 \\times 1 = 0$ : les gaines sont perpendiculaires. Elles seraient parallèles si les composantes étaient proportionnelles.'
    },
    {
      q: 'Que peut-on dire des vecteurs $\\vec{u}\\,(2\\,;\\,4)$ et $\\vec{v}\\,(3\\,;\\,6)$ ?',
      options: ['Ils sont perpendiculaires', 'Ils ont la même norme', 'Ils sont de sens contraires', 'Ils ont même direction et même sens'],
      answer: 3,
      correction: 'On passe de $\\vec{u}$ à $\\vec{v}$ en multipliant les deux composantes par 1,5. Le facteur est positif : direction et sens sont les mêmes. Un facteur négatif donnerait des sens contraires.'
    },
    {
      q: 'Un chariot roule sur 5 m, sur un sol horizontal. Le sol exerce sur lui une force verticale de 1 000 N. Quel est le travail de cette force ?',
      options: ['0 J', '5 000 J', '−5 000 J', '200 J'],
      answer: 0,
      correction: 'La force est perpendiculaire au déplacement et $\\cos 90^\\circ = 0$ : elle ne travaille pas. La valeur 5 000 J supposerait une force dirigée dans le sens du déplacement.'
    },
    {
      q: 'Un frein exerce une force de 400 N, opposée au déplacement d\'un monte-charge, sur 10 m. Quel est le travail de cette force ?',
      options: ['4 000 J', '0 J', '−4 000 J', '−40 J'],
      answer: 2,
      correction: 'L\'angle entre la force et le déplacement est de 180°, et $\\cos 180^\\circ = -1$ :$$400 \\times 10 \\times (-1) = -4000\\ \\text{J}$$Le signe moins indique que le frein retire de l\'énergie au monte-charge.'
    }
  ],

  exercices: [
    {
      titre: 'Composante d\'une force inclinée',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Pour déplacer une chaudière posée sur un chariot, Malik tire sur une sangle', f: [20, 45], a: [20, 25, 30, 35, 40], c: 'h', o: 'faire avancer le chariot' },
          { t: 'Un câble oblique retient un conduit de fumée sur un toit', f: [40, 120], a: [35, 40, 50, 55, 60], c: 'v', o: 'calculer l\'effort d\'arrachement de l\'ancrage' },
          { t: 'Une élingue inclinée soulève un côté d\'une centrale d\'air', f: [150, 400], a: [50, 55, 60, 65, 70], c: 'v', o: 'savoir quelle charge l\'élingue porte vraiment' }
        ]);
        const f = 10 * rand(cas.f[0], cas.f[1]), a = pick(cas.a), r = a * Math.PI / 180, h = cas.c === 'h';
        const k = parseFloat((h ? Math.cos(r) : Math.sin(r)).toFixed(3)), y = Math.round(f * k);
        return {
          statement: `${cas.t}, avec une force de ${nb(f)} N inclinée de ${a}° par rapport à l'horizontale. Seule la part ${h ? 'horizontale' : 'verticale'} de cette force sert à ${cas.o}.<br/><br/><strong>Quelle est la composante ${h ? 'horizontale' : 'verticale'} de la force, en N, arrondie à l'unité ?</strong>`,
          answer: y, tolerance: Math.max(1, 0.004 * y), unit: 'N',
          pieges: [f * (h ? Math.sin(r) : Math.cos(r)), f * Math.tan(r), f / k],
          hint: 'Dessine le triangle rectangle : la force est l\'hypoténuse. La composante cherchée touche-t-elle l\'angle, ou est-elle en face ?',
          solution: [
            h ? 'La composante horizontale touche l\'angle : c\'est le côté adjacent. On utilise le cosinus.' : 'La composante verticale est en face de l\'angle : c\'est le côté opposé. On utilise le sinus.',
            `Calcul :$$\\begin{aligned} F_${h ? 'x' : 'y'} &= ${f} \\times ${h ? '\\cos' : '\\sin'} ${a}^\\circ \\\\[4pt] F_${h ? 'x' : 'y'} &= ${f} \\times ${fr(k, 3)} \\approx ${y}\\ \\text{N} \\end{aligned}$$`,
            'Vérification : une composante est toujours plus petite que la force elle-même.'
          ]
        };
      }
    },
    {
      titre: 'Effort total sur un point fixe',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Une tuyauterie de chauffage se dilate et pousse son point fixe', x: [30, 90], y: [20, 60] },
          { t: 'Le vent pousse une unité extérieure posée sur une console, qui supporte aussi son poids', x: [10, 25], y: [40, 80] },
          { t: 'Un coude de grosse conduite d\'eau glacée appuie sur son support', x: [80, 200], y: [60, 160] }
        ]);
        const x = 10 * rand(cas.x[0], cas.x[1]), y = 10 * rand(cas.y[0], cas.y[1]), s = x * x + y * y, n = Math.round(Math.sqrt(s));
        return {
          statement: `${cas.t}. La force a une composante horizontale de ${nb(x)} N et une composante verticale de ${nb(y)} N. Le catalogue des fixations donne une charge maximale, sans distinguer les deux directions.<br/><br/><strong>Quelle est la norme de la force à comparer au catalogue, en N, arrondie à l'unité ?</strong>`,
          answer: n, tolerance: Math.max(1, 0.003 * n), unit: 'N',
          pieges: [x + y, Math.abs(x - y), s, Math.max(x, y)],
          hint: 'Les deux composantes sont perpendiculaires. La force est l\'hypoténuse du triangle qu\'elles forment.',
          solution: [
            `On applique le théorème de Pythagore :$$F = \\sqrt{${x}^2 + ${y}^2}$$`,
            `Résultat :$$F = \\sqrt{${s}} \\approx ${n}\\ \\text{N}$$`,
            `Vérification : la norme est plus grande que chaque composante, mais plus petite que leur somme, ${nb(x + y)} N.`
          ]
        };
      }
    },
    {
      titre: 'Résultante d\'un poids et d\'une traction',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Un crochet porte un aérotherme', p: [20, 45], f: [15, 40], o: 'un tendeur l\'écarte d\'un mur' },
          { t: 'Un piton de façade porte un caisson de ventilation', p: [30, 70], f: [20, 60], o: 'un hauban le stabilise contre le vent' },
          { t: 'Un anneau de levage porte un ballon', p: [80, 150], f: [40, 90], o: 'une corde de guidage l\'éloigne de l\'échafaudage' }
        ]);
        let p, f, a, r, fx, fy, ry, n;
        do {
          p = 10 * rand(cas.p[0], cas.p[1]); f = 10 * rand(cas.f[0], cas.f[1]); a = pick([20, 25, 30, 35, 40]); r = a * Math.PI / 180;
          fx = Math.round(f * Math.cos(r)); fy = Math.round(f * Math.sin(r)); ry = fy - p; n = Math.round(Math.sqrt(fx * fx + ry * ry));
        } while (ry > -20 || Math.abs(Math.sqrt(f * f + p * p) - n) < 0.02 * n);
        return {
          statement: `${cas.t} de poids ${nb(p)} N, qui tire vers le bas. En même temps, ${cas.o} avec une force de ${nb(f)} N, dirigée vers la droite et vers le haut, à ${a}° au-dessus de l'horizontale. Nina doit vérifier la résistance du point d'attache.<br/><br/><strong>Quelle est la norme de la résultante de ces deux forces, en N, arrondie à l'unité ?</strong>`,
          answer: n, tolerance: Math.max(2, 0.006 * n), unit: 'N',
          pieges: [p + f, Math.sqrt(fx * fx + (fy + p) * (fy + p)), Math.sqrt(f * f + p * p)],
          hint: 'Décompose d\'abord la force inclinée. Le poids n\'a qu\'une composante verticale, et elle est négative si l\'axe est dirigé vers le haut.',
          solution: [
            `Composantes de la force inclinée :$$\\begin{aligned} F_x &= ${f} \\times \\cos ${a}^\\circ \\approx ${fx}\\ \\text{N} \\\\[4pt] F_y &= ${f} \\times \\sin ${a}^\\circ \\approx ${fy}\\ \\text{N} \\end{aligned}$$`,
            `Le poids est vertical, vers le bas : ses composantes sont 0 et −${nb(p)} N.`,
            `Composantes de la résultante :$$\\begin{aligned} R_x &= ${fx}\\ \\text{N} \\\\[4pt] R_y &= ${fy} - ${p} = ${ry}\\ \\text{N} \\end{aligned}$$`,
            `Norme de la résultante :$$R = \\sqrt{${fx}^2 + (${ry})^2} \\approx ${n}\\ \\text{N}$$`
          ]
        };
      }
    },
    {
      titre: 'Travail pour déplacer du matériel',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Une ouvrière tire un transpalette chargé d\'un groupe d\'eau glacée', f: [25, 45], d: [12, 40] },
          { t: 'Un plombier tire un chariot de tubes', f: [8, 20], d: [20, 80] },
          { t: 'Un treuil tire une chaudière sur des rouleaux', f: [60, 150], d: [4, 15] }
        ]);
        const f = 10 * rand(cas.f[0], cas.f[1]), d = rand(cas.d[0], cas.d[1]), a = pick([15, 20, 25, 30, 35]);
        const c = parseFloat(Math.cos(a * Math.PI / 180).toFixed(3)), w = Math.round(f * d * c);
        return {
          statement: `${cas.t} sur ${d} m, sur un sol horizontal. La force de traction vaut ${nb(f)} N et fait un angle de ${a}° avec le sol. Pour comparer cette méthode à un engin motorisé, on veut connaître l'énergie transmise par la traction.<br/><br/><strong>Quel est le travail de la force de traction, en J, arrondi à l'unité ?</strong>`,
          answer: w, tolerance: Math.max(1, 0.005 * w), unit: 'J',
          pieges: [f * d, f * d * Math.sin(a * Math.PI / 180), f * c],
          hint: 'Seule la part de la force dirigée dans le sens du déplacement compte. Le déplacement est horizontal.',
          solution: [
            'On utilise la formule du travail :$$W = F \\times d \\times \\cos\\theta$$',
            `Application numérique :$$\\begin{aligned} W &= ${f} \\times ${d} \\times \\cos ${a}^\\circ \\\\[4pt] W &= ${f} \\times ${d} \\times ${fr(c, 3)} \\approx ${w}\\ \\text{J} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Équilibrer un point d\'accrochage',
      type: 'libre',
      source: null,
      enonce: 'Trois câbles tirent sur l\'anneau qui guide une gaine pendant le montage. Leurs forces, en newtons, ont pour composantes $\\vec{F_1}\\,(400\\,;\\,0)$, $\\vec{F_2}\\,(-150\\,;\\,300)$ et $\\vec{F_3}\\,(0\\,;\\,-200)$.<br/><br/>Le chef d\'équipe a dessiné les trois flèches bout à bout. Il remarque qu\'on ne revient pas au point de départ.<br/><br/><strong>1. Calcule les composantes de la résultante. L\'anneau est-il en équilibre ?<br/>2. Calcule la norme de la résultante.<br/>3. Quelles composantes doit avoir une quatrième force pour immobiliser l\'anneau ?<br/>4. Que montre alors le dessin des quatre flèches ?</strong>',
      figure: {
        svg: `
        <svg viewBox="0 0 360 230" role="img" aria-labelledby="pve-t2 pve-d2">
          <title id="pve-t2">Trois forces dessinées bout à bout</title>
          <desc id="pve-d2">La flèche F1 va vers la droite. La flèche F2 part de son extrémité, vers le haut et la gauche. La flèche F3 descend. L'arrivée est au-dessus et à droite du départ. Un pointillé relie l'arrivée au départ.</desc>
          <path class="trait" d="M80 190L240 190M231.9 186.1L240 190L231.9 193.9M240 190L180 70M180.1 79.0L180 70L187.1 75.5M180 70L180 144M183.9 135.9L180 144L176.1 135.9"/>
          <path class="pointille" d="M180 150L80 190"/>
          <circle class="point" cx="80" cy="190" r="4.500"/>
          <circle class="point" cx="180" cy="150" r="4.500"/>
          <text class="texte" x="160" y="212" font-size="13" text-anchor="middle">F₁</text>
          <text class="texte" x="222" y="126" font-size="13">F₂</text>
          <text class="texte" x="170" y="106" font-size="13" text-anchor="end">F₃</text>
          <text class="accent" x="70" y="186" font-size="13" text-anchor="end">départ</text>
          <text class="accent" x="166" y="144" font-size="13" text-anchor="end">arrivée</text>
        </svg>`,
        caption: 'Les flèches mises bout à bout ne se referment pas : il reste une résultante.'
      },
      correction: [
        '<strong>1.</strong> On additionne composante par composante :$$\\begin{aligned} R_x &= 400 - 150 + 0 = 250\\ \\text{N} \\\\[4pt] R_y &= 0 + 300 - 200 = 100\\ \\text{N} \\end{aligned}$$La résultante n\'est pas nulle : l\'anneau n\'est pas en équilibre.',
        '<strong>2.</strong> Norme de la résultante :$$R = \\sqrt{250^2 + 100^2} \\approx 269\\ \\text{N}$$',
        '<strong>3.</strong> La quatrième force doit annuler la résultante. Ses composantes sont opposées : −250 N à l\'horizontale et −100 N à la verticale.',
        '<strong>4.</strong> La quatrième flèche va de l\'arrivée au départ : le dessin se referme. Un polygone fermé est la traduction graphique de l\'équilibre.'
      ]
    },
    {
      titre: 'Choisir le bon coude',
      type: 'libre',
      source: null,
      enonce: 'Sur le plan d\'un étage, une gaine suit d\'abord la direction du vecteur $\\vec{u}\\,(4\\,;\\,0)$, puis celle du vecteur $\\vec{v}\\,(3\\,;\\,3)$. Plus loin, une autre gaine passe de la direction $\\vec{a}\\,(3\\,;\\,-2)$ à la direction $\\vec{b}\\,(4\\,;\\,6)$. L\'unité du plan est le mètre.<br/><br/>L\'angle entre deux directions indique le coude à commander.<br/><br/><strong>1. Calcule le produit scalaire $\\vec{u} \\cdot \\vec{v}$ et les normes des deux vecteurs.<br/>2. Déduis-en l\'angle du premier coude.<br/>3. Trouve l\'angle du second coude avec un seul calcul.</strong>',
      correction: [
        '<strong>1.</strong> Produit scalaire :$$\\vec{u} \\cdot \\vec{v} = 4 \\times 3 + 0 \\times 3 = 12$$Normes :$$\\begin{aligned} u &= \\sqrt{4^2 + 0^2} = 4 \\\\[4pt] v &= \\sqrt{3^2 + 3^2} = \\sqrt{18} \\approx 4{,}24 \\end{aligned}$$',
        '<strong>2.</strong> On isole le cosinus dans $\\vec{u} \\cdot \\vec{v} = u \\times v \\times \\cos\\theta$ :$$\\cos\\theta = \\dfrac{12}{4 \\times 4{,}24} \\approx 0{,}707$$L\'angle vaut $\\arccos(0{,}707) \\approx 45^\\circ$. Il faut un coude à 45°.',
        '<strong>3.</strong> Produit scalaire des deux directions :$$\\vec{a} \\cdot \\vec{b} = 3 \\times 4 + (-2) \\times 6 = 0$$Il est nul : les directions sont perpendiculaires. Il faut un coude à 90°.'
      ]
    }
  ],

  probleme: {
    context: 'Une centrale d\'air de 250 kg est suspendue sous une charpente par deux câbles. Le câble 1 part vers la gauche et fait un angle de 40° avec la verticale. Le câble 2 part vers la droite et fait un angle de 55° avec la verticale.<br/><br/>La centrale est immobile. Avant la mise en service, on veut vérifier que chaque câble supporte sa tension. La limite indiquée par le fournisseur est de 2 500 N par câble. On prend $g = 9{,}81$ N/kg.',
    figure: {
      svg: `
        <svg viewBox="0 0 360 260" role="img" aria-labelledby="pve-t3 pve-d3">
          <title id="pve-t3">Centrale d'air suspendue par deux câbles</title>
          <desc id="pve-d3">Deux câbles partent d'un même point d'attache au-dessus de la centrale. Le câble 1 monte vers la gauche, à 40° de la verticale. Le câble 2 monte vers la droite, à 55° de la verticale. Le poids est une flèche rouge vers le bas.</desc>
          <path class="axe" d="M30 40H340"/>
          <path class="pointille" d="M170 40V140"/>
          <path class="trait" d="M170 140L86.100 40M170 140L312.800 40"/>
          <path class="trait" d="M170 140V160M120 160H220V200H120Z"/>
          <path class="chaud" d="M170 200L170 248M173.9 239.9L170 248L166.1 239.9"/>
          <path class="axe" d="M170 100A40 40 0 0 0 144.300 109.400M170 90A50 50 0 0 1 211 111.300"/>
          <text class="accent" x="153" y="92" font-size="13" text-anchor="middle">40°</text>
          <text class="accent" x="194" y="84" font-size="13" text-anchor="middle">55°</text>
          <text class="texte" x="92" y="98" font-size="13" text-anchor="end">câble 1</text>
          <text class="texte" x="258" y="102" font-size="13">câble 2</text>
          <text class="texte" x="170" y="184" font-size="13" text-anchor="middle">250 kg</text>
          <text class="texte" x="180" y="238" font-size="13">poids P</text>
          <text class="texte-doux" x="340" y="28" font-size="13" text-anchor="end">charpente</text>
        </svg>`,
      caption: 'Les deux tensions et le poids se compensent. Les angles sont mesurés depuis la verticale.'
    },
    tasks: [
      'Calculer le poids de la centrale.',
      'Les angles sont donnés depuis la verticale. Écrire l\'équilibre des forces à l\'horizontale, puis à la verticale, avec les tensions $T_1$ et $T_2$.',
      'Exprimer $T_1$ en fonction de $T_2$, puis calculer les deux tensions.',
      'Vérifier le résultat à la verticale, puis conclure sur le choix des câbles.'
    ],
    solutions: [
      'Poids de la centrale :$$P = m \\times g = 250 \\times 9{,}81 \\approx 2453\\ \\text{N}$$',
      'Depuis la verticale, la composante horizontale s\'obtient avec le sinus et la composante verticale avec le cosinus.<br/><br/>À l\'horizontale, les deux câbles se compensent :$$T_1 \\times \\sin 40^\\circ = T_2 \\times \\sin 55^\\circ$$À la verticale, ils portent le poids à eux deux :$$T_1 \\times \\cos 40^\\circ + T_2 \\times \\cos 55^\\circ = 2453$$',
      'On isole $T_1$ dans la première équation :$$T_1 = T_2 \\times \\dfrac{0{,}819}{0{,}643} \\approx 1{,}274 \\times T_2$$On remplace dans la seconde :$$\\begin{aligned} 1{,}274 \\times 0{,}766 \\times T_2 + 0{,}574 \\times T_2 &= 2453 \\\\[4pt] 1{,}550 \\times T_2 &= 2453 \\\\[4pt] T_2 &\\approx 1583\\ \\text{N} \\end{aligned}$$On revient à $T_1$ :$$T_1 = 1{,}274 \\times 1583 \\approx 2017\\ \\text{N}$$',
      'Somme des composantes verticales :$$2017 \\times 0{,}766 + 1583 \\times 0{,}574 \\approx 2454\\ \\text{N}$$On retrouve le poids, à 1 N près à cause des arrondis.<br/><br/>Les deux tensions sont inférieures à 2 500 N : les câbles conviennent.'
    ],
    finalAnswer: 'Le câble 1 supporte environ 2 017 N et le câble 2 environ 1 583 N. Le câble le plus proche de la verticale porte le plus. Ensemble, les deux tensions dépassent le poids, car les câbles tirent aussi l\'un contre l\'autre à l\'horizontale.'
  }
});
