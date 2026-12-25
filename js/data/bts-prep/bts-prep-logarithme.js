/* =========================================================
   Spark Learning – data/bts-prep/bts-prep-logarithme.js
   Remise à niveau : logarithmes, exponentielles, décibels
   ========================================================= */

window.MODULES.push({
  id: 'bts-prep-logarithme',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Logarithmes et exponentielles',
  subtitle: 'Décibels, refroidissement et temps de réponse',
  keywords: ['Logarithme décimal', 'Logarithme népérien', 'Exponentielle', 'Décibel', 'Constante de temps', 'Demi-vie'],

  cours: {
    intro: 'Un ballon d\'eau chaude à 60 °C est coupé pendant un week-end. Il refroidit vite au début, puis de plus en plus lentement. L\'exploitant veut savoir au bout de combien d\'heures l\'eau passera sous 45 °C.<br/><br/>Ce refroidissement suit une exponentielle. Pour en sortir le temps, il faut un logarithme. Le même outil sert à additionner les bruits de deux ventilateurs.',
    principe: '<strong>Le logarithme décimal répond à une question simple</strong> : à quelle puissance faut-il élever 10 pour obtenir ce nombre ? Comme $100 = 10^2$, on a $\\log(100) = 2$. Il transforme des nombres très grands ou très petits en nombres faciles à manier. C\'est le principe du décibel.<br/><br/><strong>L\'exponentielle décrit un écart qui se réduit toujours de la même proportion.</strong> Une sonde froide plongée dans l\'eau chaude comble 63 % de l\'écart pendant une première durée $\\tau$, puis 63 % de l\'écart restant pendant la durée suivante, et ainsi de suite. Elle se rapproche de la valeur finale de plus en plus lentement.<br/><br/><strong>Le logarithme népérien $\\ln$ défait l\'exponentielle.</strong> Si $e^x = 5$, alors $x = \\ln(5)$. On l\'utilise dès que l\'inconnue est dans l\'exposant.',
    diagram: {
      title: 'Une sonde qui rejoint la température de l\'eau',
      svg: `
        <svg viewBox="0 0 360 240" role="img" aria-labelledby="plo-t plo-d">
          <title id="plo-t">Réponse exponentielle d'une sonde de température</title>
          <desc id="plo-d">En abscisse le temps, en ordonnée la part de l'écart comblée, de 0 à 100 %. La courbe monte vite puis s'aplatit. Elle atteint 63 % au temps τ, 95 % au temps 3τ et 99 % au temps 5τ.</desc>
          <path class="axe" d="M50 24V190H350"/>
          <path class="pointille" d="M50 50H345M50 101.500H105V190M215 57V190M325 51V190"/>
          <path class="trait" d="M50 190L57.3 172.6L64.6 157.4L71.9 144.1L79.2 132.4L86.4 122.2L93.7 113.2L101 105.4L108.3 98.5L115.6 92.5L122.9 87.2L130.2 82.6L137.4 78.5L144.7 75L152 71.9L159.3 69.2L166.6 66.8L173.9 64.7L181.2 62.9L188.5 61.3L195.8 59.9L203 58.7L210.3 57.6L217.6 56.6L224.9 55.8L232.2 55.1L239.5 54.5L246.8 53.9L254.1 53.4L261.3 53L268.6 52.6L275.9 52.3L283.2 52L290.5 51.8L297.8 51.5L305.1 51.4L312.3 51.2L319.6 51L326.9 50.9L334.2 50.8L341.5 50.7"/>
          <circle class="point" cx="105" cy="101.500" r="4.500"/>
          <circle class="point" cx="215" cy="57" r="4.500"/>
          <circle class="point" cx="325" cy="51" r="4.500"/>
          <text class="accent" x="114" y="116" font-size="13">63 %</text>
          <text class="accent" x="222" y="76" font-size="13">95 %</text>
          <text class="accent" x="319" y="76" font-size="13" text-anchor="end">99 %</text>
          <text class="texte" x="44" y="54" font-size="13" text-anchor="end">100 %</text>
          <text class="texte" x="44" y="194" font-size="13" text-anchor="end">0</text>
          <text class="texte" x="105" y="208" font-size="13" text-anchor="middle">τ</text>
          <text class="texte" x="215" y="208" font-size="13" text-anchor="middle">3τ</text>
          <text class="texte" x="325" y="208" font-size="13" text-anchor="middle">5τ</text>
          <text class="texte-doux" x="56" y="22" font-size="13">Part de l'écart comblée</text>
          <text class="texte-doux" x="350" y="232" font-size="13" text-anchor="end">Temps</text>
        </svg>`,
      caption: 'Après une durée τ, la sonde a comblé 63 % de l\'écart. Après 5τ, on considère qu\'elle est stabilisée.'
    },
    definitions: [
      { term: 'Logarithme décimal $\\log(x)$', def: 'Puissance à laquelle il faut élever 10 pour obtenir $x$. Exemples : $\\log(1000) = 3$, $\\log(1) = 0$, $\\log(0{,}01) = -2$. Il n\'existe que pour $x > 0$.' },
      { term: 'Exponentielle $e^x$', def: 'Puissance du nombre $e \\approx 2{,}718$. Elle est toujours positive, et $e^0 = 1$.' },
      { term: 'Logarithme népérien $\\ln(x)$', def: 'Puissance à laquelle il faut élever $e$ pour obtenir $x$. Exemples : $\\ln(e^3) = 3$ et $\\ln(1) = 0$. On passe d\'un logarithme à l\'autre avec $\\ln(x) \\approx 2{,}303 \\times \\log(x)$.' },
      { term: 'Décibel (dB)', def: 'Unité d\'un niveau, qui compare une grandeur à une référence avec un logarithme. Ajouter 3 dB revient à doubler la puissance ; ajouter 10 dB revient à la multiplier par 10.' },
      { term: 'Constante de temps $\\tau$', def: 'Durée au bout de laquelle 63 % de l\'écart est comblé. Plus elle est grande, plus l\'évolution est lente.' },
      { term: 'Demi-vie $t_{\\frac{1}{2}}$', def: 'Durée nécessaire pour diviser par deux une grandeur, ou un écart, qui décroît de façon exponentielle. Elle est la même quel que soit le point de départ.' }
    ],
    formulas: [
      { tex: '\\begin{aligned} \\ln(a \\times b) &= \\ln(a) + \\ln(b) \\\\[4pt] \\ln\\!\\left(\\dfrac{a}{b}\\right) &= \\ln(a) - \\ln(b) \\\\[4pt] \\ln(a^n) &= n \\times \\ln(a) \\end{aligned}', legende: 'Valables pour $a > 0$ et $b > 0$. Le logarithme décimal suit les mêmes règles.' },
      { tex: 'e^x = k \\;\\Longleftrightarrow\\; x = \\ln(k)', legende: '$k$ : nombre strictement positif<br/>De la même façon, $10^x = k$ équivaut à $x = \\log(k)$.' },
      { tex: 'L = 10 \\times \\log\\!\\left(\\dfrac{P}{P_0}\\right)', legende: '$L$ : niveau (dB)<br/>$P$ : puissance (W)<br/>$P_0$ : puissance de référence (W)<br/>Pour un rapport de pressions ou de tensions, le facteur est 20 au lieu de 10.' },
      { tex: 'L_{\\text{tot}} = 10 \\times \\log\\!\\left(10^{\\frac{L_1}{10}} + 10^{\\frac{L_2}{10}}\\right)', legende: '$L_{\\text{tot}}$ : niveau de deux sources ensemble (dB)<br/>$L_1$, $L_2$ : niveau de chaque source (dB)' },
      { tex: '\\theta(t) = \\theta_{\\text{f}} + (\\theta_{\\text{i}} - \\theta_{\\text{f}}) \\times e^{-\\frac{t}{\\tau}}', legende: '$\\theta(t)$ : température à l\'instant $t$ (°C)<br/>$\\theta_{\\text{i}}$, $\\theta_{\\text{f}}$ : températures initiale et finale (°C)<br/>$t$ et $\\tau$ : dans la même unité de temps' },
      { tex: 't_{\\frac{1}{2}} = \\tau \\times \\ln(2) \\approx 0{,}693 \\times \\tau', legende: '$t_{\\frac{1}{2}}$ : demi-vie<br/>$\\tau$ : constante de temps, dans la même unité' }
    ],
    method: {
      title: 'Trouver un temps placé dans une exponentielle',
      steps: [
        'Écrire l\'équation avec la valeur cherchée à la place de $\\theta(t)$.',
        'Isoler l\'exponentielle : soustraire la température finale, puis diviser par l\'écart initial.',
        'Vérifier que le nombre obtenu est compris entre 0 et 1. Sinon, la température demandée n\'est jamais atteinte.',
        'Appliquer $\\ln$ des deux côtés : l\'exposant descend.',
        'Isoler $t$, puis vérifier le résultat en le remettant dans l\'équation de départ.'
      ]
    },
    example: {
      statement: 'L\'eau d\'un ballon coupé est à 60 °C, dans un local à 20 °C. Sa température suit la loi $\\theta(t) = 20 + 40 \\times e^{-\\frac{t}{50}}$, avec $t$ en heures.<br/><br/>Au bout de combien de temps l\'eau est-elle à 45 °C ?',
      steps: [
        'On écrit l\'équation à résoudre :$$20 + 40 \\times e^{-\\frac{t}{50}} = 45$$',
        'On isole l\'exponentielle :$$\\begin{aligned} 40 \\times e^{-\\frac{t}{50}} &= 45 - 20 = 25 \\\\[4pt] e^{-\\frac{t}{50}} &= \\dfrac{25}{40} = 0{,}625 \\end{aligned}$$',
        'On applique $\\ln$ des deux côtés :$$-\\dfrac{t}{50} = \\ln(0{,}625) \\approx -0{,}470$$',
        'On isole le temps :$$t = 50 \\times 0{,}470 = 23{,}5\\ \\text{h}$$'
      ],
      answer: 'L\'eau passe sous 45 °C au bout de 23,5 heures environ. Un week-end complet sans chauffage est donc trop long.'
    },
    piege: '<strong>Additionner des décibels comme des nombres ordinaires.</strong> Deux machines de 80 dB ne font pas 160 dB, mais 83 dB. Ce sont les puissances qui s\'ajoutent, pas les niveaux.<br/><br/>Autre confusion fréquente : $\\ln(a + b)$ n\'est pas égal à $\\ln(a) + \\ln(b)$. La règle porte sur le produit, jamais sur la somme. Sur la calculatrice, la touche « log » est le logarithme décimal et la touche « ln » le népérien.',
    recap: [
      'Le logarithme décimal donne l\'exposant de 10 ; le logarithme népérien donne l\'exposant de $e$.',
      'Un logarithme transforme un produit en somme et un quotient en différence.',
      'Ajouter 3 dB double la puissance ; ajouter 10 dB la multiplie par 10.',
      'Après une constante de temps, 63 % de l\'écart est comblé. Après cinq, le régime est pratiquement établi.',
      'Quand l\'inconnue est dans un exposant, on isole l\'exponentielle, puis on applique $\\ln$.'
    ]
  },

  quiz: [
    {
      q: 'Que vaut $\\ln(e^3)$ ?',
      options: ['$e^3$', '$3$', '$3e$', '$1$'],
      answer: 1,
      correction: 'Le logarithme népérien donne l\'exposant de $e$. Ici cet exposant est 3. Les deux fonctions se défont l\'une l\'autre.'
    },
    {
      q: 'Que vaut $\\ln(1)$ ?',
      options: ['$1$', '$e$', '$0$', '$-1$'],
      answer: 2,
      correction: '$e^0 = 1$, donc l\'exposant cherché est 0. Le résultat est le même avec le logarithme décimal, car $10^0 = 1$ aussi.'
    },
    {
      q: 'Quelle égalité est vraie pour tous les nombres $a$ et $b$ strictement positifs ?',
      options: ['$\\ln(a + b) = \\ln(a) + \\ln(b)$', '$\\ln(2a) = 2 \\times \\ln(a)$', '$\\ln(a - b) = \\ln(a) - \\ln(b)$', '$\\ln(a \\times b) = \\ln(a) + \\ln(b)$'],
      answer: 3,
      correction: 'Le logarithme transforme un produit en somme. Pour $2a$, la même règle donne $\\ln(2) + \\ln(a)$. Le facteur ne descend devant le logarithme que pour une puissance : $\\ln(a^2) = 2 \\times \\ln(a)$.'
    },
    {
      q: 'À quoi est égal $\\ln(e^2 \\times e^3)$ ?',
      options: ['$5$', '$6$', '$e^5$', '$e^6$'],
      answer: 0,
      correction: 'Dans un produit, les exposants s\'additionnent : $e^2 \\times e^3 = e^5$, puis $\\ln(e^5) = 5$. La réponse 6 vient d\'exposants multipliés.'
    },
    {
      q: 'La puissance acoustique d\'un ventilateur est multipliée par 1 000. De combien son niveau augmente-t-il ?',
      options: ['3 dB', '1 000 dB', '30 dB', '60 dB'],
      answer: 2,
      correction: '$$10 \\times \\log(1000) = 10 \\times 3 = 30\\ \\text{dB}$$La valeur 60 dB vient du facteur 20, réservé aux rapports de pressions.'
    },
    {
      q: 'Un compresseur produit 85 dB. On met en marche un second compresseur identique à côté. Quel est le niveau des deux ensemble ?',
      options: ['85 dB', '88 dB', '95 dB', '170 dB'],
      answer: 1,
      correction: 'La puissance acoustique double, donc le niveau augmente de $10 \\times \\log(2) \\approx 3$ dB. La valeur 95 dB correspondrait à dix compresseurs identiques.'
    },
    {
      q: 'Trois groupes de ventilation identiques produisent chacun 75 dB au même endroit. Quel est le niveau total, au décibel près ?',
      options: ['80 dB', '78 dB', '84 dB', '225 dB'],
      answer: 0,
      correction: 'On ajoute $10 \\times \\log(3) \\approx 4{,}8$ dB, soit 79,8 dB. La valeur 78 dB est celle de deux groupes seulement, et 84 dB vient de 3 dB ajoutés pour chacun des trois.'
    },
    {
      q: 'Un silencieux affaiblit le bruit de 20 dB. Par combien divise-t-il la puissance acoustique ?',
      options: ['Par 2', 'Par 10', 'Par 20', 'Par 100'],
      answer: 3,
      correction: 'On cherche le rapport dont $10 \\times \\log$ vaut 20 : c\'est $10^2 = 100$. Une division par 10 correspond à un affaiblissement de 10 dB.'
    },
    {
      q: 'L\'eau d\'un circuit contient $10^{-3}$ mol/L d\'ions responsables de l\'acidité. Le pH est l\'opposé du logarithme décimal de cette concentration. Combien vaut-il ?',
      options: ['$-3$', '$3$', '$0{,}001$', '$6{,}9$'],
      answer: 1,
      correction: '$\\log(10^{-3}) = -3$, donc le pH vaut 3 : l\'eau est acide. La valeur 6,9 vient de la touche « ln » utilisée à la place de « log ».'
    },
    {
      q: 'On te donne $e^x = 5$. Quelle est la valeur de $x$ ?',
      options: ['$\\log(5) \\approx 0{,}699$', '$\\dfrac{5}{e} \\approx 1{,}84$', '$\\ln(5) \\approx 1{,}609$', '$e^5 \\approx 148$'],
      answer: 2,
      correction: 'La base est $e$ : on utilise le logarithme népérien. Le logarithme décimal répondrait à l\'équation $10^x = 5$.'
    },
    {
      q: 'Quelle est la solution de l\'équation $2 \\times e^{0{,}5x} = 10$, au centième ?',
      options: ['0,80', '1,40', '1,61', '3,22'],
      answer: 3,
      correction: 'On isole l\'exponentielle : $e^{0{,}5x} = 5$, donc $0{,}5x = \\ln(5) \\approx 1{,}609$ et $x \\approx 3{,}22$. La valeur 1,61 oublie de diviser par 0,5, et 0,80 multiplie au lieu de diviser.'
    },
    {
      q: 'Une pièce métallique refroidit selon $\\theta(t) = 20 + 80 \\times e^{-\\frac{t}{15}}$, avec $t$ en minutes. Quelle est sa température au départ ?',
      options: ['100 °C', '80 °C', '20 °C', '15 °C'],
      answer: 0,
      correction: 'À $t = 0$, $e^0 = 1$, donc $\\theta(0) = 20 + 80 = 100$ °C. La valeur 80 °C est l\'écart initial avec l\'air, et 20 °C la température finale.'
    },
    {
      q: 'Une sonde passe d\'un air à 20 °C à une eau à 60 °C. Au bout de 8 s, elle affiche 45,3 °C. Quelle est sa constante de temps ?',
      options: ['4 s', '8 s', '12,7 s', '40 s'],
      answer: 1,
      correction: 'La sonde a gagné 25,3 °C sur un écart de 40 °C, soit 63 %. C\'est ce qui définit une durée égale à $\\tau$. La valeur 40 s est la durée $5\\tau$, au bout de laquelle la sonde est stabilisée.'
    },
    {
      q: 'Le chlore d\'une eau stockée disparaît de façon exponentielle. Quelle part reste-t-il après trois demi-vies ?',
      options: ['33,3 %', '25 %', '12,5 %', '0 %'],
      answer: 2,
      correction: 'À chaque demi-vie, la quantité est divisée par 2 :$$\\dfrac{1}{2 \\times 2 \\times 2} = \\dfrac{1}{8} = 12{,}5\\ \\%$$La valeur 33,3 % divise par 3, comme si la baisse était régulière.'
    }
  ],

  exercices: [
    {
      titre: 'Niveau sonore de deux machines',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Sur la toiture d\'un supermarché, deux condenseurs à air fonctionnent côte à côte', o: 'en limite de propriété', l: [48, 60] },
          { t: 'Dans un local technique, une pompe et un compresseur tournent en même temps', o: 'au poste de contrôle', l: [68, 82] },
          { t: 'Dans une cuisine professionnelle, une hotte et une chambre froide fonctionnent ensemble', o: 'au poste de préparation', l: [58, 68] }
        ]);
        const l1 = rand(cas.l[0], cas.l[1]), l2 = l1 + rand(2, 6);
        const p1 = 1, p2 = parseFloat(Math.pow(10, (l2 - l1) / 10).toFixed(2));
        const lt = parseFloat((l1 + 10 * Math.log10(p1 + p2)).toFixed(1));
        const s = parseFloat((p1 + p2).toFixed(2)), g = parseFloat((10 * Math.log10(s)).toFixed(1));
        return {
          statement: `${cas.t}. Seule, la première produit ${l1} dB ${cas.o}. Seule, la seconde en produit ${l2}. L'acousticien Tom doit prévoir le niveau quand les deux fonctionnent.<br/><br/><strong>Quel est le niveau sonore total, en dB, arrondi au dixième ?</strong>`,
          answer: lt, tolerance: 0.15, unit: 'dB',
          pieges: [l1 + l2, l2, (l1 + l2) / 2, l2 + 3],
          hint: 'Les niveaux ne s\'ajoutent pas, les puissances si. Transforme chaque niveau en puissance de 10, additionne, puis reviens en décibels avec le logarithme décimal.',
          solution: [
            `On utilise la formule d'addition de deux niveaux :$$L_{\\text{tot}} = 10 \\times \\log\\!\\left(10^{\\frac{${l1}}{10}} + 10^{\\frac{${l2}}{10}}\\right)$$`,
            `Pour garder des nombres simples, on compare tout à la première machine. La seconde est ${l2 - l1} dB au-dessus, sa puissance est donc multipliée par :$$10^{\\frac{${l2 - l1}}{10}} = ${fr(p2, 2)}$$`,
            `La puissance totale vaut $1 + ${fr(p2, 2)} = ${fr(s, 2)}$ fois celle de la première machine :$$10 \\times \\log(${fr(s, 2)}) = ${fr(g, 1)}\\ \\text{dB}$$`,
            `Niveau total :$$L_{\\text{tot}} = ${l1} + ${fr(g, 1)} = ${fr(lt, 1)}\\ \\text{dB}$$`
          ]
        };
      }
    },
    {
      titre: 'Température après une coupure',
      source: null,
      generate() {
        const cas = pick([
          { t: 'La chaudière d\'une école est coupée le vendredi soir', o: 'Les salles', i: [19, 21], f: [0, 8], tau: [40, 60], d: [24, 36, 48, 60] },
          { t: 'La résistance d\'un ballon d\'eau chaude tombe en panne', o: 'L\'eau du ballon', i: [55, 62], f: [16, 20], tau: [45, 70], d: [10, 12, 18, 24] },
          { t: 'Le chauffage d\'un atelier est arrêté pour la nuit', o: 'L\'air de l\'atelier', i: [16, 18], f: [-2, 6], tau: [15, 25], d: [8, 10, 12, 14] }
        ]);
        const ti = rand(cas.i[0], cas.i[1]), tf = rand(cas.f[0], cas.f[1]), tau = 5 * rand(cas.tau[0] / 5, cas.tau[1] / 5), t = pick(cas.d);
        const e = parseFloat(Math.exp(-t / tau).toFixed(3)), th = parseFloat((tf + (ti - tf) * e).toFixed(1));
        const f = tf < 0 ? `(${tf})` : tf;
        return {
          statement: `${cas.t}. ${cas.o} ${cas.o === 'Les salles' ? 'sont' : 'est'} alors à ${ti} °C et l'ambiance autour reste à ${nb(tf)} °C. D'après les relevés, la constante de temps du refroidissement est de ${tau} heures.<br/><br/>L'exploitant veut connaître la température au bout de ${t} heures.<br/><br/><strong>Quelle température prévois-tu à ce moment, en °C, arrondie au dixième ?</strong>`,
          answer: th, tolerance: 0.15, unit: '°C',
          pieges: [ti * e, tf + (ti - tf) * (1 - e), (ti - tf) * e, ti - (ti - tf) * t / tau].filter(p => Math.abs(p - th) > 0.3),
          hint: 'L\'exponentielle s\'applique à l\'écart entre la température de départ et celle de l\'ambiance. N\'oublie pas d\'ajouter ensuite la température de l\'ambiance.',
          solution: [
            `Écart de température au départ :$$${ti} - ${f} = ${ti - tf}\\ \\text{°C}$$`,
            `Part de cet écart qui reste après ${t} heures :$$e^{-\\frac{${t}}{${tau}}} = ${fr(e, 3)}$$`,
            `Température à ce moment :$$\\begin{aligned} \\theta &= ${tf} + ${ti - tf} \\times ${fr(e, 3)} \\\\[4pt] \\theta &= ${fr(th, 1)}\\ \\text{°C} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Durée d\'un refroidissement',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Un ballon tampon de chaufferie est coupé pour des travaux', i: [70, 80], f: [15, 20], c: [40, 50], tau: [20, 40], u: 'heures', a: 'L\'équipe peut ouvrir le circuit' },
          { t: 'Un four de restauration collective est arrêté après le service', i: [180, 220], f: [20, 25], c: [40, 60], tau: [30, 60], u: 'minutes', a: 'L\'agent d\'entretien peut le nettoyer' },
          { t: 'Un échangeur à plaques est isolé avant son démontage', i: [65, 80], f: [18, 24], c: [32, 40], tau: [15, 35], u: 'minutes', a: 'Le technicien peut le démonter sans se brûler' }
        ]);
        const ti = 5 * rand(Math.ceil(cas.i[0] / 5), cas.i[1] / 5), tf = rand(cas.f[0], cas.f[1]), tc = rand(cas.c[0], cas.c[1]);
        const tau = 5 * rand(cas.tau[0] / 5, cas.tau[1] / 5);
        const r = parseFloat(((tc - tf) / (ti - tf)).toFixed(3)), l = parseFloat(Math.log(r).toFixed(3)), t = Math.round(-tau * l);
        return {
          statement: `${cas.t}. Sa température est de ${ti} °C au départ, dans un local à ${tf} °C. Elle baisse de façon exponentielle, avec une constante de temps de ${tau} ${cas.u}.<br/><br/>${cas.a} dès que la température atteint ${tc} °C.<br/><br/><strong>Combien de temps faut-il attendre, en ${cas.u}, arrondi à l'unité ?</strong>`,
          answer: t, tolerance: Math.max(0.6, 0.015 * t), unit: cas.u === 'heures' ? 'h' : 'min',
          pieges: [-tau * Math.log(tc / ti), -tau * Math.log10(r), tau * (ti - tc) / (ti - tf)],
          hint: `Calcule quelle part de l'écart de départ il reste à ${tc} °C. Le logarithme népérien de cette part te donne ensuite le temps.`,
          solution: [
            `On écrit la loi de refroidissement avec la température cherchée :$$${tc} = ${tf} + ${ti - tf} \\times e^{-\\frac{t}{${tau}}}$$`,
            `On isole l'exponentielle :$$e^{-\\frac{t}{${tau}}} = \\dfrac{${tc - tf}}{${ti - tf}} = ${fr(r, 3)}$$`,
            `On applique le logarithme népérien :$$-\\dfrac{t}{${tau}} = \\ln(${fr(r, 3)}) = ${fr(l, 3)}$$`,
            `On isole le temps :$$t = ${tau} \\times ${fr(-l, 3)} \\approx ${t}\\ \\text{${cas.u === 'heures' ? 'h' : 'min'}}$$`
          ]
        };
      }
    },
    {
      titre: 'Taille d\'un évaporateur ou d\'un condenseur',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Un frigoriste choisit l\'évaporateur d\'une chambre froide', f: 'l\'air est refroidi par un fluide qui s\'évapore à température constante' },
          { t: 'Un bureau d\'études compare deux condenseurs à eau pour une pompe à chaleur', f: 'l\'eau est chauffée par un fluide qui se condense à température constante' },
          { t: 'Une technicienne vérifie l\'évaporateur d\'un climatiseur de bureau', f: 'l\'air est refroidi par un fluide qui s\'évapore à température constante' }
        ]);
        const e100 = rand(55, 92), eps = e100 / 100, r = parseFloat((1 - eps).toFixed(2)), n = parseFloat((-Math.log(r)).toFixed(2));
        return {
          statement: `${cas.t}. Dans cet appareil, ${cas.f}. Son efficacité suit alors la loi $\\varepsilon = 1 - e^{-N}$, où $N$ est un nombre sans unité qui grandit avec la surface d'échange.<br/><br/>Le projet demande une efficacité de ${e100} %.<br/><br/><strong>Quelle valeur de $N$ faut-il atteindre, arrondie au centième ?</strong>`,
          answer: n, tolerance: 0.02, unit: '',
          pieges: [-Math.log(eps), -Math.log10(r), Math.exp(-eps)].filter(p => Math.abs(p - n) > 0.04),
          hint: 'Écris l\'efficacité sous forme décimale, puis isole l\'exponentielle avant d\'utiliser la touche « ln ».',
          solution: [
            `On remplace l'efficacité par sa valeur décimale :$$${fr(eps, 2)} = 1 - e^{-N}$$`,
            `On isole l'exponentielle :$$e^{-N} = 1 - ${fr(eps, 2)} = ${fr(r, 2)}$$`,
            `On applique le logarithme népérien :$$\\begin{aligned} -N &= \\ln(${fr(r, 2)}) \\\\[4pt] N &= ${fr(n, 2)} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Suivre la baisse du chlore dans une réserve d\'eau',
      type: 'libre',
      source: null,
      enonce: 'Un agent suit la concentration en chlore d\'une réserve d\'eau après l\'arrêt de l\'injection. Il mesure 4 mg/L au départ, 2 mg/L après 3 heures, puis 1 mg/L après 6 heures.<br/><br/><strong>1. Montre que ces mesures sont compatibles avec une décroissance exponentielle, et donne la demi-vie.<br/>2. Quelle concentration prévois-tu après 9 heures ?<br/>3. Calcule la constante de temps $\\tau$, en heures.<br/>4. La concentration sera-t-elle exactement nulle un jour, selon ce modèle ?</strong>',
      figure: {
        svg: `
        <svg viewBox="0 0 360 220" role="img" aria-labelledby="plo-t2 plo-d2">
          <title id="plo-t2">Décroissance du chlore au cours du temps</title>
          <desc id="plo-d2">En abscisse le temps en heures, en ordonnée la concentration. Les mesures sont 4 mg/L à 0 heure, 2 mg/L à 3 heures et 1 mg/L à 6 heures. Un point d'interrogation est placé à 9 heures.</desc>
          <path class="axe" d="M40 24V180H350"/>
          <path class="pointille" d="M40 112H130V180M40 146H220V180M310 163V180"/>
          <path class="trait" d="M40 44L47.5 51.6L55 58.8L62.5 65.6L70 72.1L77.5 78.1L85 83.8L92.5 89.2L100 94.3L107.5 99.1L115 103.7L122.5 108L130 112L137.5 115.8L145 119.4L152.5 122.8L160 126L167.5 129.1L175 131.9L182.5 134.6L190 137.2L197.5 139.6L205 141.8L212.5 144L220 146L227.5 147.9L235 149.7L242.5 151.4L250 153L257.5 154.5L265 156L272.5 157.3L280 158.6L287.5 159.8L295 160.9L302.5 162L310 163L317.5 164L325 164.9L332.5 165.7L340 166.5"/>
          <circle class="point" cx="40" cy="44" r="4.500"/>
          <circle class="point" cx="130" cy="112" r="4.500"/>
          <circle class="point" cx="220" cy="146" r="4.500"/>
          <text class="accent" x="310" y="154" font-size="13" text-anchor="middle">?</text>
          <text class="texte" x="32" y="48" font-size="13" text-anchor="end">4</text>
          <text class="texte" x="32" y="116" font-size="13" text-anchor="end">2</text>
          <text class="texte" x="32" y="150" font-size="13" text-anchor="end">1</text>
          <text class="texte" x="40" y="198" font-size="13" text-anchor="middle">0</text>
          <text class="texte" x="130" y="198" font-size="13" text-anchor="middle">3</text>
          <text class="texte" x="220" y="198" font-size="13" text-anchor="middle">6</text>
          <text class="texte" x="310" y="198" font-size="13" text-anchor="middle">9</text>
          <text class="texte-doux" x="48" y="22" font-size="13">Chlore (mg/L)</text>
          <text class="texte-doux" x="350" y="216" font-size="13" text-anchor="end">Temps (h)</text>
        </svg>`,
        caption: 'Concentration en chlore mesurée toutes les trois heures.'
      },
      correction: [
        '<strong>1.</strong> En 3 heures, la concentration passe de 4 à 2 mg/L. Pendant les 3 heures suivantes, elle passe de 2 à 1 mg/L.<br/><br/>Elle est divisée par 2 à chaque intervalle de même durée : c\'est la marque d\'une décroissance exponentielle. La demi-vie est de 3 heures.',
        '<strong>2.</strong> Après 9 heures, une troisième demi-vie s\'est écoulée :$$\\dfrac{1}{2} = 0{,}5\\ \\text{mg/L}$$',
        '<strong>3.</strong> On utilise la relation entre demi-vie et constante de temps :$$\\begin{aligned} \\tau &= \\dfrac{t_{\\frac{1}{2}}}{\\ln(2)} \\\\[8pt] \\tau &= \\dfrac{3}{0{,}693} \\approx 4{,}33\\ \\text{h} \\end{aligned}$$',
        '<strong>4.</strong> Non. Une exponentielle se rapproche de zéro sans jamais l\'atteindre. En pratique, après $5\\tau$, soit environ 22 heures, il reste moins de 1 % du chlore de départ.'
      ]
    },
    {
      titre: 'Temporisation d\'une carte de régulation',
      type: 'libre',
      source: null,
      enonce: 'Une carte de régulation retarde la mise en marche d\'un ventilateur. Un condensateur de 100 µF se charge sous 12 V à travers une résistance de 10 kΩ. Sa tension suit la loi $u(t) = 12 \\times \\left(1 - e^{-\\frac{t}{\\tau}}\\right)$, avec $\\tau = R \\times C$.<br/><br/>Le ventilateur démarre quand la tension atteint 9 V.<br/><br/><strong>1. Calcule la constante de temps, en secondes.<br/>2. Quelle est la tension au bout d\'une durée $\\tau$ ?<br/>3. Au bout de combien de temps le ventilateur démarre-t-il ?</strong>',
      correction: [
        '<strong>1.</strong> On convertit d\'abord : 10 kΩ font $10 \\times 10^3$ Ω et 100 µF font $100 \\times 10^{-6}$ F.$$\\tau = 10 \\times 10^3 \\times 100 \\times 10^{-6} = 1\\ \\text{s}$$',
        '<strong>2.</strong> Au bout de $\\tau$, l\'exposant vaut −1 :$$\\begin{aligned} u &= 12 \\times (1 - e^{-1}) \\\\[4pt] u &= 12 \\times 0{,}632 \\approx 7{,}6\\ \\text{V} \\end{aligned}$$C\'est bien 63 % de la tension finale.',
        '<strong>3.</strong> On résout l\'équation $u(t) = 9$ :$$\\begin{aligned} 1 - e^{-\\frac{t}{\\tau}} &= \\dfrac{9}{12} = 0{,}75 \\\\[4pt] e^{-\\frac{t}{\\tau}} &= 0{,}25 \\\\[4pt] t &= -\\tau \\times \\ln(0{,}25) \\approx 1{,}39\\ \\text{s} \\end{aligned}$$Le ventilateur démarre environ 1,4 s après la mise sous tension.'
      ]
    }
  ],

  probleme: {
    context: 'Le four d\'une boulangerie monte de 20 °C à 200 °C. L\'installateur récupère sa chaleur pour chauffer de l\'eau. La température du four suit la loi $\\theta(t) = 200 - 180 \\times e^{-\\frac{t}{8}}$, avec $t$ en minutes.<br/><br/>L\'échangeur de récupération se met en marche quand le four atteint 170 °C. Le boulanger demande que ce soit fait en moins de 25 minutes.',
    figure: {
      svg: `
        <svg viewBox="0 0 360 240" role="img" aria-labelledby="plo-t3 plo-d3">
          <title id="plo-t3">Montée en température du four</title>
          <desc id="plo-d3">En abscisse le temps en minutes, en ordonnée la température. La courbe part de 20 °C et se rapproche de 200 °C. Un trait pointillé horizontal marque le seuil de 170 °C. Le temps correspondant est à calculer.</desc>
          <path class="axe" d="M46 24V200H350"/>
          <path class="pointille" d="M46 40H345M46 64H172V200"/>
          <path class="chaud" d="M46 184L53.3 169.9L60.5 157.2L67.8 145.7L75 135.3L82.3 126L89.6 117.6L96.8 110L104.1 103.1L111.3 96.9L118.6 91.3L125.9 86.3L133.1 81.8L140.4 77.7L147.6 74L154.9 70.7L162.2 67.7L169.4 64.9L176.7 62.5L183.9 60.3L191.2 58.3L198.5 56.5L205.7 54.9L213 53.4L220.2 52.1L227.5 50.9L234.8 49.9L242 48.9L249.3 48L256.5 47.2L263.8 46.5L271.1 45.9L278.3 45.3L285.6 44.8L292.8 44.3L300.1 43.9L307.4 43.5L314.6 43.2L321.9 42.9L329.1 42.6L336.4 42.3"/>
          <circle class="point" cx="172.100" cy="64" r="4.500"/>
          <path class="axe" d="M116.400 196V204M186.800 196V204M257.200 196V204M327.600 196V204"/>
          <text class="texte" x="38" y="44" font-size="13" text-anchor="end">200</text>
          <text class="texte" x="38" y="68" font-size="13" text-anchor="end">170</text>
          <text class="texte" x="38" y="188" font-size="13" text-anchor="end">20</text>
          <text class="accent" x="180" y="84" font-size="13">seuil de mise en marche</text>
          <text class="accent" x="166" y="194" font-size="13" text-anchor="end">t = ?</text>
          <text class="texte" x="116" y="218" font-size="13" text-anchor="middle">8</text>
          <text class="texte" x="187" y="218" font-size="13" text-anchor="middle">16</text>
          <text class="texte" x="257" y="218" font-size="13" text-anchor="middle">24</text>
          <text class="texte" x="328" y="218" font-size="13" text-anchor="middle">32</text>
          <text class="texte-doux" x="54" y="22" font-size="13">Température (°C)</text>
          <text class="texte-doux" x="350" y="236" font-size="13" text-anchor="end">Temps (min)</text>
        </svg>`,
      caption: 'Le four se rapproche de 200 °C. L\'instant où il atteint 170 °C se calcule avec un logarithme.'
    },
    tasks: [
      'Quelle est la constante de temps du four ? Calculer sa température au bout de cette durée et vérifier que 63 % de la montée est faite.',
      'Au bout de combien de temps le four atteint-il 170 °C ?',
      'La demande du boulanger est-elle respectée ?',
      'Au bout de combien de temps 99 % de la montée est-elle faite ? Comparer à $5\\tau$.'
    ],
    solutions: [
      'Par lecture de la formule, $\\tau = 8$ min.$$\\begin{aligned} \\theta(8) &= 200 - 180 \\times e^{-1} \\\\[4pt] \\theta(8) &= 200 - 180 \\times 0{,}368 \\approx 133{,}8\\ \\text{°C} \\end{aligned}$$Le four a gagné 113,8 °C sur les 180 °C à parcourir :$$\\dfrac{113{,}8}{180} \\approx 0{,}63$$',
      'On cherche $t$ tel que $\\theta(t) = 170$ :$$\\begin{aligned} 180 \\times e^{-\\frac{t}{8}} &= 200 - 170 = 30 \\\\[4pt] e^{-\\frac{t}{8}} &= \\dfrac{30}{180} \\approx 0{,}1667 \\\\[4pt] -\\dfrac{t}{8} &= \\ln(0{,}1667) \\approx -1{,}792 \\\\[4pt] t &= 8 \\times 1{,}792 \\approx 14{,}3\\ \\text{min} \\end{aligned}$$',
      'Le seuil est atteint après 14,3 minutes, donc avant 25 minutes. La demande est respectée, avec une marge de $25 - 14{,}3 = 10{,}7$ minutes.',
      'Quand 99 % de la montée est faite, il reste 1 % de l\'écart :$$\\begin{aligned} e^{-\\frac{t}{8}} &= 0{,}01 \\\\[4pt] t &= -8 \\times \\ln(0{,}01) \\\\[4pt] t &= 8 \\times 4{,}605 \\approx 36{,}8\\ \\text{min} \\end{aligned}$$La durée $5\\tau$ vaut 40 minutes. Elle est un peu plus longue, car elle correspond à 99,3 % de la montée.'
    ],
    finalAnswer: 'La récupération de chaleur démarre environ 14,3 minutes après l\'allumage. La limite de 25 minutes est respectée.'
  }
});
