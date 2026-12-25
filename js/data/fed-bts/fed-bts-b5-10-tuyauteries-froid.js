/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b5-10-tuyauteries-froid.js
   Génie climatique : tuyauteries frigorifiques
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b5-10-tuyauteries-froid',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Tuyauteries frigorifiques',
  subtitle: 'Matériaux, isolation, pente et choix du diamètre',
  keywords: ['Cuivre', 'Isolation', 'Pente', 'Ligne d\'aspiration', 'Ligne liquide', 'Diamètre', 'Étanchéité'],

  cours: {
    intro: 'Un frigoriste relie les meubles froids d\'un magasin à leur groupe extérieur, 30 mètres plus loin. Il doit choisir le tube, son diamètre, son isolation et son tracé.<br/><br/>Un tuyau mal choisi fait perdre de la puissance, retient l\'huile ou goutte sur les clients. Chaque ligne du circuit a ses propres règles.',
    principe: 'Trois lignes relient les composants. Le fluide n\'y est pas dans le même état : on ne les traite donc pas de la même façon.<br/><br/><strong>L\'aspiration</strong> transporte un gaz froid à basse pression. Elle a le plus gros diamètre. Elle est toujours isolée : sinon la vapeur d\'eau de l\'air se condense ou givre sur le tube, et le gaz se réchauffe avant le compresseur.<br/><br/><strong>Le refoulement</strong> transporte un gaz chaud à haute pression. On l\'isole surtout pour éviter les brûlures ou pour récupérer sa chaleur.<br/><br/><strong>La ligne liquide</strong> transporte un liquide dense, à une température proche de l\'ambiance. Son diamètre est petit. On ne l\'isole que dans certains cas : soleil, local chaud, ou liquide plus froid que l\'air.<br/><br/><strong>Le diamètre</strong> est un compromis. Trop petit, il crée des pertes de charge. Trop grand, il ralentit le gaz, et l\'huile ne revient plus. <strong>La pente</strong> des parties horizontales aide l\'huile à couler dans le sens du gaz.',
    diagram: {
      title: 'Une aspiration isolée et en pente',
      svg: `
        <svg viewBox="0 0 360 206" role="img" aria-labelledby="tf-t tf-d">
          <title id="tf-t">Tuyau d'aspiration en pente vers le compresseur</title>
          <desc id="tf-d">À gauche l'évaporateur, à droite le compresseur, plus bas. Le tuyau qui les relie descend légèrement vers le compresseur. Il est entouré d'un isolant, dessiné en pointillés. La longueur horizontale est notée L et la différence de hauteur delta h.</desc>
          <rect class="trait" x="12" y="57" width="70" height="26"/><path class="trait" d="M12 70L20 70L29 63L38 77L47 63L56 77L65 63L74 70L82 70"/>
          <path class="froid" d="M82 70L300 118"/>
          <path class="pointille" d="M91 61L294 105.700M87 82L290 126.700"/>
          <circle class="trait" cx="314" cy="121" r="14"/><path class="trait" d="M304.5 110.8L327.6 117.9M301.1 126.5L325.2 129.4"/>
          <path class="froid" d="M190.1 89.1L196 95L188.2 97.9"/>
          <path class="axe" d="M82 44V34M300 44V34M82 39H300M89 35L82 39L89 43M293 35L300 39L293 43"/>
          <path class="axe" d="M340 70V118M336 77L340 70L344 77M336 111L340 118L344 111"/>
          <path class="pointille" d="M218 70H336"/>
          <text class="texte" x="191" y="30" font-size="13" text-anchor="middle">Longueur L</text>
          <text class="texte" x="332" y="60" font-size="13" text-anchor="middle">Δh</text>
          <text class="texte" x="47" y="106" font-size="13" text-anchor="middle">Évaporateur</text>
          <text class="texte" x="300" y="158" font-size="13" text-anchor="middle">Compresseur</text>
          <text class="texte" x="160" y="132" font-size="13" text-anchor="middle">Isolant</text>
          <text class="texte-doux" x="180" y="192" font-size="13" text-anchor="middle">Pente exagérée pour être visible</text>
        </svg>`,
      caption: 'L\'huile coule dans le sens du gaz, vers le compresseur. La pente réelle est de l\'ordre de 1 à 2 cm par mètre.'
    },
    definitions: [
      { term: 'Ligne d\'aspiration', def: 'Tuyauterie entre l\'évaporateur et le compresseur. Elle contient un gaz froid à basse pression.' },
      { term: 'Ligne de refoulement', def: 'Tuyauterie entre le compresseur et le condenseur. Elle contient un gaz chaud à haute pression.' },
      { term: 'Ligne liquide', def: 'Tuyauterie entre le condenseur et le détendeur. Elle contient un liquide à haute pression.' },
      { term: 'Cuivre recuit', def: 'Cuivre souple, livré en couronne et cintrable. Il est utilisé pour les petits diamètres.' },
      { term: 'Cuivre écroui', def: 'Cuivre rigide, livré en barres droites. Il est utilisé pour les diamètres plus gros et les parties apparentes.' },
      { term: 'Isolation', def: 'Gaine à cellules fermées, collée sans interruption autour du tube. Elle évite la condensation et limite les échanges de chaleur.' },
      { term: 'Pente', def: 'Différence de hauteur par mètre de tuyau horizontal. Une pente de 2 cm par mètre se note aussi 2 %.' }
    ],
    formulas: [
      { tex: '\\Delta h = L \\times \\dfrac{i}{100}', legende: '$\\Delta h$ : différence de hauteur entre les deux extrémités (m)<br/>$L$ : longueur horizontale (m)<br/>$i$ : pente (%)' },
      { tex: 'd_{\\text{min}} = \\sqrt{\\dfrac{4 \\times q_v}{\\pi \\times v_{\\text{max}}}}', legende: '$d_{\\text{min}}$ : plus petit diamètre intérieur possible (m)<br/>$q_v$ : débit volumique du fluide (m³/s)<br/>$v_{\\text{max}}$ : vitesse maximale demandée (m/s)' },
      { tex: '\\Delta p = \\rho \\times g \\times h', legende: '$\\Delta p$ : baisse de pression due à la montée du liquide (Pa)<br/>$\\rho$ : masse volumique du liquide (kg/m³)<br/>$g = 9{,}81$ N/kg<br/>$h$ : hauteur de montée (m)' }
    ],
    method: {
      title: 'Choisir et tracer une ligne d\'aspiration',
      steps: [
        'Choisir le matériau selon le fluide : du cuivre pour la plupart des fluides, de l\'acier avec l\'ammoniac.',
        'Calculer le diamètre minimal avec le débit et la vitesse maximale demandée.',
        'Prendre le diamètre du commerce juste supérieur.',
        'Vérifier la vitesse à la plus faible charge, pour le retour d\'huile.',
        'Calculer la différence de hauteur et orienter la descente vers le compresseur, sans point bas intermédiaire.',
        'Prévoir l\'isolation sur toute la longueur, coudes et colliers compris.'
      ]
    },
    example: {
      statement: 'La ligne d\'aspiration d\'une chambre froide comporte une partie horizontale de 12 m. Le débit de gaz est de 36 m³/h. Le cahier des charges demande une vitesse de 12 m/s au plus et une pente de 2 % vers le compresseur.<br/><br/>Les diamètres intérieurs disponibles sont 20, 26, 33 et 40 mm.<br/><br/>Quel diamètre choisir ? De combien le tuyau doit-il descendre ?',
      steps: [
        'Débit en m³/s :$$q_v = \\dfrac{36}{3600} = 0{,}010\\ \\text{m}^3\\text{/s}$$',
        'Diamètre minimal :$$\\begin{aligned} d_{\\text{min}} &= \\sqrt{\\dfrac{4 \\times q_v}{\\pi \\times v_{\\text{max}}}} \\\\[8pt] d_{\\text{min}} &= \\sqrt{\\dfrac{4 \\times 0{,}010}{\\pi \\times 12}} \\\\[8pt] d_{\\text{min}} &= 0{,}0326\\ \\text{m} = 32{,}6\\ \\text{mm} \\end{aligned}$$',
        'Différence de hauteur :$$\\Delta h = 12 \\times \\dfrac{2}{100} = 0{,}24\\ \\text{m}$$'
      ],
      answer: 'On choisit le tube de 33 mm, juste au-dessus de 32,6 mm. Le tuyau descend de 24 cm entre l\'évaporateur et la fin de la partie horizontale.'
    },
    piege: '<strong>Prendre « le tube au-dessus » pour toutes les lignes, au cas où.</strong> Sur l\'aspiration, un tube trop gros ralentit le gaz et retient l\'huile. Sur la ligne liquide, il augmente la masse de fluide du circuit, donc son prix et les rejets en cas de fuite.<br/><br/>On calcule le diamètre minimal, on prend le diamètre du commerce juste supérieur, puis on vérifie la vitesse.',
    recap: [
      'L\'aspiration est toujours isolée ; la ligne liquide ne l\'est que dans certains cas.',
      'Le cuivre recuit est souple et livré en couronne ; le cuivre écroui est rigide et livré en barres.',
      'L\'ammoniac attaque le cuivre : on utilise alors de l\'acier.',
      'La partie horizontale de l\'aspiration descend vers le compresseur, pour aider l\'huile.',
      'Une montée de la ligne liquide fait baisser la pression et consomme du sous-refroidissement.'
    ]
  },

  quiz: [
    {
      q: 'Pourquoi isole-t-on toujours la ligne d\'aspiration ?',
      options: [
        'Pour garder la chaleur du gaz refoulé',
        'Pour éviter la condensation de l\'air sur le tube',
        'Pour empêcher le fluide de geler dans le tube',
        'Pour réduire le bruit du compresseur dans le local'
      ],
      answer: 1,
      correction: 'Le tube est plus froid que l\'air : sans isolant, l\'eau contenue dans l\'air s\'y condense ou y givre. L\'isolant évite aussi que le gaz se réchauffe avant le compresseur. Le fluide, lui, ne gèle pas à ces températures.'
    },
    {
      q: 'Un installateur relie un petit climatiseur avec un tube souple livré en couronne. Quel matériau utilise-t-il ?',
      options: ['Du cuivre écroui', 'De l\'acier noir', 'Du cuivre recuit', 'De l\'acier galvanisé'],
      answer: 2,
      correction: 'Le recuit rend le cuivre souple : on peut le dérouler et le cintrer. Le cuivre écroui est rigide et livré en barres droites. Les deux noms sont souvent inversés.'
    },
    {
      q: 'Une patinoire utilise de l\'ammoniac. Quel matériau choisit-on pour ses tuyauteries ?',
      options: [
        'L\'acier, car l\'ammoniac attaque le cuivre',
        'Le cuivre recuit, car il se cintre facilement',
        'Le cuivre écroui, car il supporte la pression',
        'Le PVC, car il ne se corrode pas au froid'
      ],
      answer: 0,
      correction: 'En présence d\'humidité, l\'ammoniac corrode le cuivre et ses alliages. On utilise de l\'acier ou de l\'acier inoxydable. Le PVC ne convient ni à la pression ni au froid d\'un circuit frigorifique.'
    },
    {
      q: 'Dans quel sens doit descendre la partie horizontale d\'une aspiration ?',
      options: [
        'Vers l\'évaporateur, pour ralentir le gaz',
        'Vers l\'évaporateur, pour ramener le liquide',
        'Dans un sens ou l\'autre, si la pente est faible',
        'Vers le compresseur, pour ramener l\'huile'
      ],
      answer: 3,
      correction: 'La pente aide l\'huile à avancer dans le même sens que le gaz. Une pente vers l\'évaporateur la ferait revenir en arrière et créerait un point bas.'
    },
    {
      q: 'Une partie horizontale de 15 m a une pente de 1 %. Quelle est la différence de hauteur ?',
      options: ['1,5 cm', '15 cm', '30 cm', '1,5 m'],
      answer: 1,
      correction: 'Une pente de 1 % correspond à 1 cm par mètre :$$15 \\times 1 = 15\\ \\text{cm}$$La valeur 30 cm correspond à une pente de 2 %.'
    },
    {
      q: 'Pour la même puissance, pourquoi l\'aspiration a-t-elle un plus gros diamètre que la ligne liquide ?',
      options: [
        'Le gaz froid occupe bien plus de volume que le liquide',
        'La masse de fluide est plus grande à l\'aspiration',
        'La pression est plus élevée à l\'aspiration',
        'L\'isolant prend une partie de la place dans le tube'
      ],
      answer: 0,
      correction: 'La masse qui circule est la même partout. Mais 1 kg de gaz à basse pression occupe un volume bien plus grand que 1 kg de liquide : il faut une plus grande section. La pression est au contraire plus faible à l\'aspiration.'
    },
    {
      q: 'La ligne liquide traverse une chaufferie à 45 °C. Que faut-il prévoir ?',
      options: [
        'Rien, car le liquide est à haute pression',
        'Une pente deux fois plus forte vers le détendeur',
        'Une isolation, pour que le liquide ne chauffe pas',
        'Un tube plus petit, pour accélérer le liquide'
      ],
      answer: 2,
      correction: 'Un liquide réchauffé perd son sous-refroidissement et peut former des bulles avant le détendeur. L\'isolation limite ce réchauffement. Un tube plus petit augmenterait la perte de charge, ce qui favorise aussi les bulles.'
    },
    {
      q: 'Le détendeur est placé 10 m plus haut que le condenseur. Quel est l\'effet sur le liquide ?',
      options: [
        'Sa pression augmente pendant la montée',
        'Sa pression ne dépend que du diamètre du tube',
        'Sa température augmente avec la hauteur',
        'Sa pression diminue et des bulles peuvent apparaître'
      ],
      answer: 3,
      correction: 'Le poids de la colonne de liquide fait baisser la pression quand on monte. Si elle passe sous la pression de saturation, une partie du liquide se vaporise. Il faut assez de sous-refroidissement au départ.'
    }
  ],

  exercices: [
    {
      titre: 'Pente d\'une ligne d\'aspiration',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'sous le plafond d\'un supermarché', qui: 'Sofia', l: [16, 34] },
          { t: 'dans le couloir technique d\'un hôpital', qui: 'Malik', l: [20, 45] },
          { t: 'au-dessus des chambres froides d\'un traiteur', qui: 'Jade', l: [6, 15] }
        ]);
        const L = rand(lieu.l[0], lieu.l[1]), i = pick([0.5, 1.5, 2]);
        const h = parseFloat((L * i).toFixed(1));
        return {
          statement: `${lieu.qui} pose une ligne d'aspiration ${lieu.t}. La partie horizontale mesure ${L} m. Le cahier des charges demande une pente de ${nb(i)} % vers le compresseur, pour aider l'huile à revenir.<br/><br/>Avant de percer les murs pour les colliers, il faut connaître la différence de hauteur entre les deux extrémités.<br/><br/><strong>De combien de centimètres le tuyau doit-il descendre, avec une décimale ?</strong>`,
          answer: h, tolerance: 0.2, unit: 'cm',
          pieges: [h / 100, L / i, L * i * 10].filter(p => Math.abs(p - h) > 0.4),
          hint: 'Une pente de 1 % veut dire 1 cm de descente pour chaque mètre de tuyau.',
          solution: [
            `Différence de hauteur en mètres :$$\\begin{aligned} \\Delta h &= L \\times \\dfrac{i}{100} \\\\[8pt] \\Delta h &= ${L} \\times \\dfrac{${fr(i)}}{100} = ${fr(h / 100, 3)}\\ \\text{m} \\end{aligned}$$`,
            `En centimètres :$$\\Delta h = ${fr(h, 1)}\\ \\text{cm}$$`,
            'L\'extrémité la plus basse est du côté du compresseur.'
          ]
        };
      }
    },
    {
      titre: 'Diamètre minimal du tube',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'la chambre froide d\'une école hôtelière', q: [12, 30] },
          { t: 'les vitrines d\'une boucherie', q: [8, 20] },
          { t: 'l\'entrepôt d\'un grossiste', q: [45, 90] }
        ]);
        const q = rand(lieu.q[0], lieu.q[1]), v = pick([8, 10, 12]);
        const d = parseFloat((Math.sqrt(4 * q / 3600 / Math.PI / v) * 1000).toFixed(1));
        return {
          statement: `Un technicien d'études choisit le tube d'aspiration pour ${lieu.t}. Le compresseur aspire ${q} m³/h de gaz. Le cahier des charges limite la vitesse à ${v} m/s, pour éviter le bruit et une perte de charge trop forte.<br/><br/>Il prendra ensuite le diamètre du commerce juste au-dessus de son résultat.<br/><br/><strong>Quel est le diamètre intérieur minimal du tube, en mm, arrondi au dixième ?</strong>`,
          answer: d, tolerance: Math.max(0.2, 0.01 * d), unit: 'mm',
          pieges: [d / 2, d * Math.sqrt(Math.PI) / 2, d * d * Math.PI / 400].filter(p => Math.abs(p - d) > 0.03 * d),
          hint: 'Calcule d\'abord la section nécessaire : le débit en m³/s divisé par la vitesse. Déduis-en le diamètre d\'un disque de cette section.',
          solution: [
            `Section minimale :$$S = \\dfrac{q_v}{v} = \\dfrac{${q}}{3600 \\times ${v}} = ${fr(q / 3600 / v * 1e4, 3)} \\times 10^{-4}\\ \\text{m}^2$$`,
            `Diamètre minimal :$$\\begin{aligned} d_{\\text{min}} &= \\sqrt{\\dfrac{4 \\times S}{\\pi}} \\\\[8pt] d_{\\text{min}} &= \\sqrt{\\dfrac{4 \\times ${fr(q / 3600 / v * 1e4, 3)} \\times 10^{-4}}{\\pi}} \\\\[8pt] d_{\\text{min}} &= ${fr(d / 1000, 4)}\\ \\text{m} = ${fr(d, 1)}\\ \\text{mm} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Une ligne liquide qui monte',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'Le condenseur d\'un cinéma est dans la cour et les évaporateurs sont sous le toit.', h: [8, 16] },
          { t: 'Le groupe froid d\'un musée est au sous-sol et les évaporateurs sont dans les étages.', h: [5, 14] },
          { t: 'Le condenseur d\'une boulangerie est au sol, derrière le magasin, et l\'évaporateur est à l\'étage.', h: [3, 5] }
        ]);
        const f = pick([{ n: 'R134a', r: 1147 }, { n: 'R32', r: 893 }]);
        const h = rand(lieu.h[0], lieu.h[1]);
        const p = parseFloat((f.r * 9.81 * h / 1e5).toFixed(2));
        return {
          statement: `${lieu.t} La ligne liquide monte de ${h} m. Elle est remplie de ${f.n} liquide à 40 °C, dont la masse volumique est de ${nb(f.r)} kg/m³.<br/><br/>Le frigoriste craint que la pression ne baisse trop et que des bulles se forment avant le détendeur. On prend g = 9,81 N/kg et on néglige les frottements.<br/><br/><strong>De combien la pression baisse-t-elle entre le bas et le haut, en bar, arrondie au centième ?</strong>`,
          answer: p, tolerance: Math.max(0.01, 0.01 * p), unit: 'bar',
          pieges: [1000 * 9.81 * h / 1e5, f.r * h / 1e5, f.r * 9.81 * h / 1e6],
          hint: 'C\'est le poids de la colonne de liquide qui compte. Le résultat de la formule est en pascals, et 1 bar vaut 100 000 Pa.',
          solution: [
            `Baisse de pression :$$\\begin{aligned} \\Delta p &= \\rho \\times g \\times h \\\\[8pt] \\Delta p &= ${f.r} \\times 9{,}81 \\times ${h} \\\\[8pt] \\Delta p &= ${Math.round(f.r * 9.81 * h)}\\ \\text{Pa} \\end{aligned}$$`,
            `Conversion en bar :$$\\Delta p = \\dfrac{${Math.round(f.r * 9.81 * h)}}{100000} = ${fr(p, 2)}\\ \\text{bar}$$`,
            'Le sous-refroidissement à la sortie du condenseur doit compenser cette baisse, en plus des pertes de charge.'
          ]
        };
      }
    },
    {
      titre: 'Contrôler l\'étanchéité d\'une pompe à chaleur',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'La pompe à chaleur d\'une piscine contient 9,5 kg de R410A. Chaque kilogramme de ce fluide rejeté dans l\'air a le même effet sur le climat que 2 088 kg de CO₂.<br/><br/>Le carnet d\'entretien rappelle la fréquence des contrôles d\'étanchéité, sans détecteur de fuite fixe. De 5 à 50 tonnes équivalent CO₂, un contrôle par an. De 50 à 500 tonnes, un contrôle tous les six mois. Avec un détecteur fixe, les contrôles sont deux fois plus espacés.<br/><br/>On estime que l\'installation perd 3 % de sa charge par an.<br/><br/><strong>1. Calcule la charge en tonnes équivalent CO₂ et donne la fréquence des contrôles, sans puis avec détecteur fixe.<br/>2. Calcule les rejets annuels dus aux fuites, en kg équivalent CO₂.<br/>3. Où faut-il chercher les fuites en priorité sur la tuyauterie ?</strong>',
      correction: [
        '<strong>1.</strong> Charge en équivalent CO₂ :$$9{,}5 \\times 2088 = 19836\\ \\text{kg}$$soit environ 19,8 tonnes. On est entre 5 et 50 tonnes : il faut un contrôle par an, ou un contrôle tous les deux ans avec un détecteur fixe.',
        '<strong>2.</strong> Masse de fluide perdue chaque année :$$0{,}03 \\times 9{,}5 = 0{,}285\\ \\text{kg}$$Rejets correspondants :$$0{,}285 \\times 2088 = 595\\ \\text{kg}$$Une fuite de moins de 300 g rejette plus d\'une demi-tonne de CO₂.',
        '<strong>3.</strong> On contrôle d\'abord les raccords vissés et évasés, les vannes, les brasures, les bouchons des vannes de service et les zones qui vibrent près du compresseur. Une trace d\'huile est un bon indice, car l\'huile sort avec le fluide.'
      ]
    },
    {
      titre: 'Relire un devis de tuyauterie',
      type: 'libre',
      source: null,
      enonce: 'Pour la chambre froide d\'un restaurant, un devis indique : « Aspiration en cuivre, non isolée, posée de niveau. Ligne liquide en cuivre, isolée sur toute sa longueur, 6 m à l\'intérieur dans un local à 20 °C. Brasage des tubes. »<br/><br/>Le liquide sort du condenseur à 35 °C. Le gaz d\'aspiration est à −5 °C.<br/><br/><strong>1. Quelles erreurs relèves-tu sur l\'aspiration ? Quelles seraient leurs conséquences ?<br/>2. L\'isolation de la ligne liquide est-elle nécessaire ici ?<br/>3. Pourquoi demande-t-on souvent de faire passer de l\'azote dans les tubes pendant le brasage ?</strong>',
      correction: [
        '<strong>1.</strong> L\'aspiration doit être isolée. À −5 °C, le tube nu se couvrirait de givre, puis goutterait à chaque arrêt. Le gaz se réchaufferait aussi avant le compresseur, ce qui réduit la masse aspirée et la puissance.<br/><br/>Elle ne doit pas être posée de niveau : il faut une légère pente vers le compresseur pour le retour d\'huile.',
        '<strong>2.</strong> Non. Le liquide à 35 °C est plus chaud que le local à 20 °C : il ne peut pas y avoir de condensation sur le tube. Le liquide se refroidit même un peu, ce qui augmente le sous-refroidissement. On peut supprimer cette isolation du devis.',
        '<strong>3.</strong> À la température du brasage, l\'oxygène de l\'air oxyde l\'intérieur du cuivre et forme des particules noires. Elles iraient boucher le filtre et le détendeur. L\'azote chasse l\'air du tube et évite cette oxydation.'
      ]
    }
  ],

  probleme: {
    context: 'Un magasin de surgelés déplace son groupe frigorifique existant, au R134a, dans la cour du rez-de-chaussée. Les tuyauteries sont à refaire. L\'évaporateur d\'une chambre est au premier étage, 5 m plus haut. L\'aspiration comporte une partie horizontale de 20 m, puis descend vers le compresseur. Le débit de gaz est de 24 m³/h.<br/><br/>Le cahier des charges demande une vitesse d\'aspiration de 12 m/s au plus et une pente de 1,5 %. Les diamètres intérieurs disponibles sont 20, 26, 33 et 40 mm.<br/><br/>Le liquide sort du condenseur avec 4 °C de sous-refroidissement. Sa masse volumique est de 1 147 kg/m³. La pression de saturation varie de 0,26 bar par degré.',
    tasks: [
      'Choisir le diamètre de l\'aspiration et calculer la vitesse obtenue.',
      'Calculer la différence de hauteur de la partie horizontale et donner son sens.',
      'Calculer la baisse de pression du liquide due à la montée de 5 m.',
      'Le liquide arrive-t-il sans bulles au détendeur, si les frottements et le filtre prennent encore 0,25 bar ?'
    ],
    solutions: [
      'Débit : 24 m³/h correspondent à 0,00667 m³/s.$$\\begin{aligned} d_{\\text{min}} &= \\sqrt{\\dfrac{4 \\times 0{,}00667}{\\pi \\times 12}} \\\\[8pt] d_{\\text{min}} &= 0{,}0266\\ \\text{m} = 26{,}6\\ \\text{mm} \\end{aligned}$$Le tube de 26 mm est un peu trop petit. On prend celui de 33 mm, de section $8{,}55 \\times 10^{-4}\\ \\text{m}^2$ :$$v = \\dfrac{0{,}00667}{8{,}55 \\times 10^{-4}} = 7{,}8\\ \\text{m/s}$$',
      'Différence de hauteur :$$\\Delta h = 20 \\times \\dfrac{1{,}5}{100} = 0{,}30\\ \\text{m}$$Le tuyau descend de 30 cm dans le sens du gaz, vers le compresseur.',
      'Baisse de pression :$$\\begin{aligned} \\Delta p &= \\rho \\times g \\times h \\\\[8pt] \\Delta p &= 1147 \\times 9{,}81 \\times 5 \\\\[8pt] \\Delta p &= 56260\\ \\text{Pa} = 0{,}56\\ \\text{bar} \\end{aligned}$$',
      'Baisse totale :$$0{,}56 + 0{,}25 = 0{,}81\\ \\text{bar}$$Sous-refroidissement perdu :$$\\dfrac{0{,}81}{0{,}26} = 3{,}1\\ \\text{°C}$$Le liquide en avait 4 °C : il en reste 0,9 °C. Il arrive donc sans bulles, mais avec peu de marge.'
    ],
    finalAnswer: 'L\'aspiration est en tube de 33 mm (7,8 m/s), avec une descente de 30 cm vers le compresseur. La montée du liquide coûte 0,56 bar. Il reste 0,9 °C de sous-refroidissement au détendeur : il faudra surveiller la perte de charge du filtre.'
  }
});
