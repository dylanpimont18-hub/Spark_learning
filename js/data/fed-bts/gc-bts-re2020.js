/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-re2020.js
   Génie climatique : réglementation énergétique et environnementale
   Valeurs réglementaires vérifiées en décembre 2026
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-re2020',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: "Réglementation énergétique et environnementale",
  subtitle: "RE2020 dans le neuf, DPE et rénovation dans l'existant",
  keywords: ['RE2020', 'Bbio', 'Cep', 'Ic énergie', 'Ic construction', 'Degrés-heures', 'DPE', 'Énergie primaire'],

  cours: {
    intro: "Un bureau d'études reçoit les plans d'une maison neuve. Avant le chantier, il doit prouver par le calcul que le projet respecte la réglementation environnementale, la RE2020.<br/><br/>Le lendemain, un propriétaire l'appelle pour un appartement ancien mal classé au diagnostic de performance énergétique (DPE). Ce ne sont ni les mêmes règles, ni les mêmes seuils.",
    principe: "<strong>La RE2020 concerne la construction neuve.</strong> Elle s'applique aux logements depuis le 1er janvier 2022, aux bureaux et aux bâtiments d'enseignement primaire et secondaire depuis le 1er juillet 2022, et à d'autres bâtiments tertiaires et industriels depuis le 1er mai 2026.<br/><br/>Elle poursuit trois objectifs : consommer moins, émettre moins de gaz à effet de serre, rester confortable en été. Elle les vérifie avec <strong>six indicateurs</strong>. Chacun a une valeur maximale, et il faut respecter les six.<br/><br/><strong>Valeurs moyennes maximales pour l'habitation, permis déposé de 2025 à 2027</strong><table><tr><th>Indicateur</th><th>Maison individuelle</th><th>Logement collectif</th></tr><tr><td>Bbio (points)</td><td>63</td><td>65</td></tr><tr><td>Cep (kWh d'énergie primaire par m² et par an)</td><td>75</td><td>85</td></tr><tr><td>Cep,nr (même unité)</td><td>55</td><td>70</td></tr><tr><td>Ic énergie (kg CO₂ éq./m²)</td><td>160</td><td>260 (320 sur réseau de chaleur)</td></tr><tr><td>Ic construction (kg CO₂ éq./m²)</td><td>530</td><td>650</td></tr></table>Ces valeurs sont ensuite <strong>modulées</strong> selon le climat, l'altitude ou la surface des logements : le seuil d'un projet réel est donc différent. Le seuil d'Ic construction baisse par paliers, en 2025, 2028 et 2031.<br/><br/><strong>Le gaz dans le neuf.</strong> Un décret du 12 septembre 2026 limite les émissions des équipements de chauffage installés dans un bâtiment neuf. En pratique, il écarte les chaudières à gaz et au fioul des logements dont le permis est déposé à partir du 1er janvier 2027.<br/><br/>Les seuils et les dates de ce cours sont ceux connus fin 2026 : vérifie toujours le texte en vigueur.<br/><br/><strong>Énergie finale et énergie primaire.</strong> Le compteur mesure l'énergie finale. La réglementation compte l'énergie primaire, prélevée dans la nature pour fournir cette énergie finale. Dans la RE2020, 1 kWh d'électricité finale compte pour 2,3 kWh d'énergie primaire.<br/><br/><strong>Le DPE classe un logement de A à G</strong>, avec deux critères : la consommation d'énergie primaire et les émissions de gaz à effet de serre. Le plus mauvais des deux donne la classe.<table><tr><th>Classe</th><th>Énergie primaire (kWh/m² par an)</th><th>Émissions (kg CO₂ éq./m² par an)</th></tr><tr><td>A</td><td>moins de 70</td><td>moins de 6</td></tr><tr><td>B</td><td>70 à moins de 110</td><td>6 à moins de 11</td></tr><tr><td>C</td><td>110 à moins de 180</td><td>11 à moins de 30</td></tr><tr><td>D</td><td>180 à moins de 250</td><td>30 à moins de 50</td></tr><tr><td>E</td><td>250 à moins de 330</td><td>50 à moins de 70</td></tr><tr><td>F</td><td>330 à moins de 420</td><td>70 à moins de 100</td></tr><tr><td>G</td><td>420 et plus</td><td>100 et plus</td></tr></table>Ces limites sont adaptées pour les logements de 40 m² ou moins et, dans certaines zones, au-dessus de 800 m d'altitude.<br/><br/>Un logement classé G n'est plus considéré comme décent pour une nouvelle location depuis le 1er janvier 2025. Selon le calendrier en vigueur fin 2026, la règle s'étendra à la classe F en 2028, puis à la classe E en 2034. Une réforme est en discussion : ce calendrier peut changer.<br/><br/>Dans le tertiaire existant, les bâtiments d'au moins 1 000 m² doivent réduire leur consommation d'énergie finale : 40 % en 2030, 50 % en 2040 et 60 % en 2050, par rapport à une année de référence. Atteindre un niveau de consommation fixé par activité est une autre façon d'être conforme.",
    diagrams: [
      {
        title: "Ce que mesure chaque indicateur",
        svg: `
        <svg viewBox="0 0 360 336" role="img" aria-labelledby="re-t1 re-d1">
          <title id="re-t1">Les six indicateurs de la RE2020 et ce qu'ils mesurent</title>
          <desc id="re-d1">Le bâti fixe les besoins, mesurés par le Bbio. Les équipements transforment ces besoins en consommations, mesurées par Cep et Cep,nr. Ces consommations causent des émissions, mesurées par Ic énergie. Le bâti agit aussi sur le confort d'été, mesuré par DH. Les matériaux, les équipements et le chantier causent des émissions mesurées par Ic construction.</desc>
          <rect class="trait-doux" x="10" y="10" width="180" height="46"/>
          <text class="texte" x="100" y="30" text-anchor="middle" font-size="13">Bâti : isolation,</text>
          <text class="texte" x="100" y="47" text-anchor="middle" font-size="13">orientation, vitrages</text>
          <path class="trait" d="M100 56V88M95.500 81L100 89L104.500 81"/>
          <rect class="trait" x="10" y="90" width="180" height="46"/>
          <text class="texte" x="100" y="110" text-anchor="middle" font-size="13">Besoins</text>
          <text class="accent" x="100" y="127" text-anchor="middle" font-size="13">Bbio</text>
          <path class="trait" d="M100 136V184M95.500 177L100 185L104.500 177"/>
          <text class="texte-doux" x="112" y="165" font-size="13">rendements des équipements</text>
          <rect class="trait" x="10" y="186" width="180" height="46"/>
          <text class="texte" x="100" y="206" text-anchor="middle" font-size="13">Consommations</text>
          <text class="accent" x="100" y="223" text-anchor="middle" font-size="13">Cep et Cep,nr</text>
          <path class="trait" d="M100 232V278M95.500 271L100 279L104.500 271"/>
          <text class="texte-doux" x="112" y="260" font-size="13">énergie utilisée</text>
          <rect class="trait" x="10" y="280" width="180" height="46"/>
          <text class="texte" x="100" y="300" text-anchor="middle" font-size="13">Émissions sur 50 ans</text>
          <text class="accent" x="100" y="317" text-anchor="middle" font-size="13">Ic énergie</text>
          <path class="trait" d="M190 33H222M215 28.500L223 33L215 37.500"/>
          <rect class="trait" x="224" y="10" width="126" height="46"/>
          <text class="texte" x="287" y="30" text-anchor="middle" font-size="13">Confort d'été</text>
          <text class="accent" x="287" y="47" text-anchor="middle" font-size="13">DH</text>
          <rect class="trait-doux" x="224" y="176" width="126" height="56"/>
          <text class="texte" x="287" y="192" text-anchor="middle" font-size="13">Matériaux,</text>
          <text class="texte" x="287" y="208" text-anchor="middle" font-size="13">équipements,</text>
          <text class="texte" x="287" y="224" text-anchor="middle" font-size="13">chantier</text>
          <path class="trait" d="M287 232V278M282.500 271L287 279L291.500 271"/>
          <rect class="trait" x="224" y="280" width="126" height="46"/>
          <text class="texte" x="287" y="300" text-anchor="middle" font-size="13">Émissions</text>
          <text class="accent" x="287" y="317" text-anchor="middle" font-size="13">Ic construction</text>
        </svg>`,
        caption: "Les six indicateurs de la RE2020. Chacun répond à une question différente : aucun ne remplace les autres."
      },
      {
        title: "Les deux seuils du confort d'été",
        svg: `
        <svg viewBox="0 0 360 130" role="img" aria-labelledby="re-t2 re-d2">
          <title id="re-t2">Échelle des degrés-heures d'inconfort</title>
          <desc id="re-d2">Sous 350 °C.h, le bâtiment est conforme. Entre 350 et 1 250 °C.h, il est conforme, mais un forfait de refroidissement s'ajoute aux consommations. Au-delà de 1 250 °C.h, il n'est pas conforme.</desc>
          <path class="axe" d="M12 72H346M339 67.500L347 72L339 76.500"/>
          <path class="trait" d="M95 62V82M255 62V82"/>
          <text class="texte" x="95" y="100" text-anchor="middle" font-size="13">350</text>
          <text class="texte" x="255" y="100" text-anchor="middle" font-size="13">1 250</text>
          <text class="texte-doux" x="350" y="122" text-anchor="end" font-size="13">DH (°C.h)</text>
          <text class="texte" x="50" y="50" text-anchor="middle" font-size="13">Conforme</text>
          <text class="texte" x="175" y="33" text-anchor="middle" font-size="13">Conforme, avec</text>
          <text class="texte" x="175" y="50" text-anchor="middle" font-size="13">un forfait de froid</text>
          <text class="texte" x="304" y="50" text-anchor="middle" font-size="13">Non conforme</text>
        </svg>`,
        caption: "Seuils de DH dans le cas courant d'un logement. Le seuil haut est relevé dans certains cas, par exemple un logement climatisé exposé au bruit en zone méditerranéenne."
      }
    ],
    definitions: [
      { term: "Bbio (besoin bioclimatique)", def: "Besoins de chauffage, de refroidissement et d'éclairage du bâti, en points. Il dépend de l'isolation, de l'orientation et des vitrages, pas du générateur choisi." },
      { term: "Cep", def: "Consommation annuelle d'énergie primaire rapportée à la surface, en kWh/(m²·an). Elle compte le chauffage, le refroidissement, l'eau chaude sanitaire, l'éclairage, la ventilation et les auxiliaires, ainsi que les parties communes et les ascenseurs." },
      { term: "Cep,nr", def: "Même calcul que le Cep, limité à l'énergie primaire non renouvelable. Le bois y compte pour zéro." },
      { term: "Ic énergie", def: "Émissions de gaz à effet de serre dues aux consommations d'énergie pendant 50 ans, en kg d'équivalent CO₂ par m²." },
      { term: "Ic construction", def: "Émissions dues aux produits de construction, aux équipements et au chantier, de la fabrication à la fin de vie, sur 50 ans, en kg d'équivalent CO₂ par m²." },
      { term: "DH (degrés-heures d'inconfort)", def: "Somme, sur la saison chaude, des écarts entre la température intérieure et la température de confort, qui varie de 26 à 28 °C. Unité : °C.h." },
      { term: "DPE", def: "Diagnostic de performance énergétique, valable 10 ans, demandé à la vente et à la location d'un logement. Il décrit un bâtiment existant ; il ne prouve pas la conformité à la RE2020." }
    ],
    formulas: [
      { tex: 'E_{\\text{p}} = k \\times E_{\\text{f}}', legende: "$E_{\\text{p}}$ : énergie primaire (kWh)<br/>$E_{\\text{f}}$ : énergie finale, celle du compteur (kWh)<br/>$k$ : coefficient de conversion<br/>RE2020 : électricité 2,3 ; gaz 1 ; bois 1 dans le Cep et 0 dans le Cep,nr<br/>DPE, électricité : 1,9 pour un diagnostic fait en 2026, 1,7 à partir du 1er janvier 2027" },
      { tex: 'C_{\\text{ep}} = \\dfrac{k_1\\, E_{\\text{f}1} + k_2\\, E_{\\text{f}2} + \\dots}{S_{\\text{réf}}}', legende: "$C_{\\text{ep}}$ : consommation d'énergie primaire (kWh/(m²·an))<br/>$E_{\\text{f}1}$, $E_{\\text{f}2}$ : consommations finales de chaque énergie (kWh/an)<br/>$S_{\\text{réf}}$ : surface de référence (m²)" },
      { tex: 'C_{\\text{ep,max}} = C_{\\text{ep,moy}} \\times (1 + M_1 + M_2 + \\dots)', legende: "$C_{\\text{ep,max}}$ : seuil à respecter par le projet<br/>$C_{\\text{ep,moy}}$ : valeur moyenne du texte, donnée dans le tableau<br/>$M_1$, $M_2$ : coefficients de modulation, positifs ou négatifs (climat, surface…)" }
    ],
    method: {
      title: "Vérifier un projet neuf",
      steps: [
        "Vérifier que le bâtiment est neuf, puis relever son usage et la date de dépôt du permis.",
        "Convertir chaque consommation finale en énergie primaire, avec le coefficient de son énergie.",
        "Additionner, puis diviser par la surface de référence pour obtenir le Cep. Refaire le calcul pour le Cep,nr.",
        "Calculer les seuils du projet avec les coefficients de modulation.",
        "Comparer les six indicateurs un par un, avec la même unité, et conclure. Un seul dépassement suffit à rendre le projet non conforme."
      ]
    },
    example: {
      statement: "Une maison neuve de 110 m² est chauffée par un poêle à granulés. Sur un an, le calcul donne 1 500 kWh d'électricité et 4 000 kWh de bois, en énergie finale. La somme des coefficients de modulation vaut 0,04.<br/><br/>Le projet respecte-t-il les seuils de Cep et de Cep,nr ?",
      steps: [
        "Cep, avec 2,3 pour l'électricité et 1 pour le bois :$$\\begin{aligned} C_{\\text{ep}} &= \\dfrac{2{,}3 \\times 1500 + 1 \\times 4000}{110} \\\\[8pt] C_{\\text{ep}} &= \\dfrac{7450}{110} = 67{,}7 \\end{aligned}$$en kWh/(m²·an).",
        "Cep,nr, avec 2,3 pour l'électricité et 0 pour le bois :$$\\begin{aligned} C_{\\text{ep,nr}} &= \\dfrac{2{,}3 \\times 1500 + 0 \\times 4000}{110} \\\\[8pt] C_{\\text{ep,nr}} &= \\dfrac{3450}{110} = 31{,}4 \\end{aligned}$$en kWh/(m²·an).",
        "Seuils du projet :$$\\begin{aligned} C_{\\text{ep,max}} &= 75 \\times (1 + 0{,}04) = 78 \\\\[4pt] C_{\\text{ep,nr,max}} &= 55 \\times (1 + 0{,}04) = 57{,}2 \\end{aligned}$$",
        "Comparaison : 67,7 est inférieur à 78, et 31,4 est inférieur à 57,2."
      ],
      answer: "Les deux seuils sont respectés. Il reste à vérifier le Bbio, l'Ic énergie, l'Ic construction et les DH avant de conclure sur la conformité."
    },
    piege: "<strong>Comparer l'énergie finale au seuil.</strong> Dans l'exemple, la consommation finale est de 5 500 kWh, soit 50 kWh/m² par an. Cette valeur n'est pas le Cep.<br/><br/>Les seuils portent sur l'énergie primaire. Il faut convertir chaque énergie avant d'additionner, et utiliser le coefficient du bon texte : celui de la RE2020 n'est pas celui du DPE.",
    recap: [
      "La RE2020 s'applique au neuf et vérifie six indicateurs : Bbio, Cep, Cep,nr, Ic énergie, Ic construction et DH.",
      "Le Bbio juge le bâti. Le Cep juge le bâti et ses équipements.",
      "On convertit l'énergie finale en énergie primaire avant toute comparaison.",
      "Entre 350 °C.h et le seuil haut, le bâtiment reste conforme, mais ses consommations sont pénalisées.",
      "Le DPE classe un logement avec deux critères. Le plus mauvais donne la classe."
    ]
  },

  quiz: [
    {
      q: "Dans un projet neuf, on remplace une chaudière à granulés par une pompe à chaleur, sans toucher au bâti. Quel indicateur garde la même valeur ?",
      options: ["Le Cep", "L'Ic énergie", "Le Bbio", "Le Cep,nr"],
      answer: 2,
      correction: "Le Bbio mesure les besoins du bâti : isolation, orientation, vitrages. Il ne dépend pas du générateur. Les trois autres indicateurs dépendent de l'énergie consommée, donc de l'équipement."
    },
    {
      q: "Le calcul d'une maison neuve donne DH = 800 °C.h, pour un seuil haut de 1 250 °C.h. Que faut-il conclure ?",
      options: [
        "Le projet est conforme et ses consommations ne changent pas",
        "Le projet est conforme et un forfait s'ajoute aux consommations",
        "Le projet n'est pas conforme, car il dépasse 350 °C.h",
        "Le projet n'est pas conforme tant qu'il n'est pas climatisé"
      ],
      answer: 1,
      correction: "Entre 350 °C.h et le seuil haut, l'exigence est respectée, mais un forfait de refroidissement est ajouté aux consommations d'énergie. C'est le dépassement du seuil haut, et non de 350 °C.h, qui rend le projet non conforme."
    },
    {
      q: "Un bâtiment neuf consomme 40 kWh d'électricité finale par m² et par an, et aucune autre énergie. Quel est son Cep au sens de la RE2020 ?",
      options: ["17,4 kWh/(m²·an)", "40 kWh/(m²·an)", "92 kWh/(m²·an)", "103,2 kWh/(m²·an)"],
      answer: 2,
      correction: "On convertit en énergie primaire :$$C_{\\text{ep}} = 2{,}3 \\times 40 = 92$$en kWh/(m²·an). La valeur 40 est l'énergie finale. La valeur 103,2 vient de 2,58, le coefficient de l'ancienne réglementation thermique 2012."
    },
    {
      q: "Une chaudière à granulés chauffe un petit immeuble neuf. Comment son énergie bois est-elle comptée ?",
      options: [
        "Coefficient 1 dans le Cep et 0 dans le Cep,nr",
        "Coefficient 0 dans le Cep et 1 dans le Cep,nr",
        "Coefficient 0 dans le Cep et dans le Cep,nr",
        "Coefficient 2,3 dans le Cep et 1 dans le Cep,nr"
      ],
      answer: 0,
      correction: "Le bois est une énergie primaire renouvelable. Il compte donc dans la consommation totale, le Cep, mais pas dans la part non renouvelable, le Cep,nr. Le compter pour zéro partout reviendrait à croire que le Cep ignore les énergies renouvelables achetées."
    },
    {
      q: "Un maître d'ouvrage veut réduire l'Ic construction de son projet. Quelle action agit directement sur cet indicateur ?",
      options: [
        "Programmer un abaissement de température la nuit",
        "Réduire la ventilation des bureaux inoccupés",
        "Augmenter le rendement saisonnier du générateur",
        "Remplacer une partie du béton par du bois"
      ],
      answer: 3,
      correction: "L'Ic construction compte les émissions des matériaux, des équipements et du chantier. Les trois autres actions portent sur l'énergie consommée pendant l'usage, donc sur le Cep ou l'Ic énergie."
    },
    {
      q: "Le DPE d'un appartement de 70 m² indique 160 kWh d'énergie primaire et 35 kg d'équivalent CO₂ par m² et par an. Quelle est sa classe ?",
      options: ["Classe B", "Classe C", "Classe D", "Classe E"],
      answer: 2,
      correction: "Avec 160 kWh/m², l'énergie donne la classe C. Avec 35 kg/m², les émissions donnent la classe D, de 30 à moins de 50. Le plus mauvais critère l'emporte : l'appartement est en classe D."
    },
    {
      q: "Un immeuble de bureaux de 3 000 m², construit en 1985, change sa chaufferie et son isolation, sans extension. Quel texte ne s'applique pas à ce projet ?",
      options: [
        "Les règles de ventilation des locaux de travail",
        "Les exigences de la RE2020 sur les bâtiments neufs",
        "Les règles de sécurité contre l'incendie",
        "La réduction des consommations du tertiaire existant"
      ],
      answer: 1,
      correction: "La RE2020 porte sur la construction neuve. Un bâtiment existant suit d'autres règles, dont la réduction progressive des consommations pour les surfaces tertiaires d'au moins 1 000 m². Les règles de sécurité et de ventilation restent valables."
    },
    {
      q: "Au 1er janvier 2027, le coefficient de l'électricité dans le DPE passe de 1,9 à 1,7. Que devient un logement tout électrique, sans travaux ?",
      options: [
        "Sa consommation finale baisse, mais pas sa facture",
        "Sa consommation primaire augmente, car le coefficient baisse",
        "Sa facture d'électricité baisse d'environ 10 %",
        "Sa consommation primaire baisse, mais pas sa facture"
      ],
      answer: 3,
      correction: "Seule la conversion change : 100 kWh d'énergie finale comptent pour 170 kWh d'énergie primaire au lieu de 190. Le compteur, lui, indique toujours 100 kWh. L'étiquette peut donc s'améliorer sans économie réelle."
    },
    {
      q: "Une maison neuve a un Cep de 70 pour un seuil de 78, et un Cep,nr de 62 pour un seuil de 57. Que faut-il conclure ?",
      options: [
        "Le projet est conforme, car le Cep total compte seul",
        "Le projet est conforme, car la moyenne des écarts est positive",
        "Le projet n'est pas conforme, car le Cep,nr est trop élevé",
        "Le projet n'est pas conforme, car le Cep doit égaler son seuil"
      ],
      answer: 2,
      correction: "Chaque indicateur doit respecter son propre seuil. L'avance prise sur le Cep ne compense pas le dépassement du Cep,nr. Augmenter la part d'énergie renouvelable ou réduire les besoins peut corriger le projet."
    }
  ],

  exercices: [
    {
      titre: "Calculer le Cep d'un projet neuf",
      source: null,
      generate() {
        const m = (v, d = 0) => fr(v, d).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
        const p = pick([
          { t: "une maison neuve équipée d'une chaudière à granulés", s: [100, 140], e: [12, 17], b: [25, 40] },
          { t: "un petit immeuble neuf relié à une chaufferie à granulés", s: [600, 900], e: [80, 130], b: [220, 340] },
          { t: "une école primaire neuve chauffée au bois déchiqueté", s: [1200, 1800], e: [220, 340], b: [200, 350] }
        ]);
        const s = 10 * rand(p.s[0] / 10, p.s[1] / 10);
        const e = 100 * rand(p.e[0], p.e[1]), b = 100 * rand(p.b[0], p.b[1]);
        const ep = Math.round(2.3 * e), tot = ep + b;
        const cep = parseFloat((tot / s).toFixed(1));
        return {
          statement: `Nadia termine l'étude réglementaire pour ${p.t}. La surface de référence est de ${nb(s)} m². Le logiciel annonce, en énergie finale, ${nb(e)} kWh d'électricité et ${nb(b)} kWh de bois par an.<br/><br/>Avant d'envoyer le dossier, Nadia recalcule le Cep à la main. Dans la RE2020, le coefficient de conversion vaut 2,3 pour l'électricité et 1 pour le bois dans le Cep.<br/><br/><strong>Quel est le Cep du projet, en kWh/(m²·an), arrondi au dixième ?</strong>`,
          answer: cep, tolerance: Math.max(0.15, 0.005 * cep), unit: 'kWh/(m²·an)',
          pieges: [(e + b) / s, 2.3 * (e + b) / s, 2.3 * e / s],
          hint: "Convertis d'abord l'électricité en énergie primaire. Ajoute ensuite le bois avec son propre coefficient, puis divise par la surface.",
          solution: [
            `Énergie primaire due à l'électricité :$$2{,}3 \\times ${m(e)} = ${m(ep)}\\ \\text{kWh}$$`,
            `Énergie primaire totale, avec un coefficient 1 pour le bois :$$${m(ep)} + ${m(b)} = ${m(tot)}\\ \\text{kWh}$$`,
            `Rapport à la surface de référence :$$C_{\\text{ep}} = \\dfrac{${m(tot)}}{${m(s)}} = ${fr(cep, 1)}$$en kWh/(m²·an).`
          ]
        };
      }
    },
    {
      titre: "Calculer le seuil propre à un projet",
      source: null,
      generate() {
        const p = pick([
          { t: "une maison neuve en montagne", nom: 'Cep,nr', base: 55, g: [15, 35], h: [-5, 5], u: "le climat est froid" },
          { t: "une petite maison neuve proche de la Méditerranée", nom: 'Cep', base: 75, g: [-25, -15], h: [2, 9], u: "le climat est doux" },
          { t: "un immeuble neuf de petits logements", nom: 'Cep', base: 85, g: [2, 10], h: [3, 9], u: "les logements sont plus petits que la moyenne" }
        ]);
        const g = rand(p.g[0], p.g[1]); let h; do { h = rand(p.h[0], p.h[1]); } while (h === 0);
        const som = g + h, max = Math.round(p.base * (100 + som) / 10) / 10;
        const sg = v => (v < 0 ? '- ' : '+ ') + fr(Math.abs(v) / 100, 2);
        const n = v => nb(v / 100, 2);
        return {
          statement: `Le bureau d'études prépare le dossier pour ${p.t}. La valeur moyenne maximale du ${p.nom} est de ${p.base} kWh/(m²·an), mais elle doit être adaptée au projet, car ${p.u}.<br/><br/>Le logiciel fournit deux coefficients de modulation : ${n(g)} pour la situation géographique et ${n(h)} pour la surface moyenne des logements. Les autres coefficients sont nuls.<br/><br/><strong>Quel est le seuil de ${p.nom} à respecter pour ce projet, en kWh/(m²·an), arrondi au dixième ?</strong>`,
          answer: max, tolerance: 0.2, unit: 'kWh/(m²·an)',
          pieges: [p.base, p.base * (1 - som / 100), p.base + som / 100],
          hint: "Additionne les coefficients de modulation, avec leur signe, puis ajoute 1. Ce facteur multiplie la valeur moyenne maximale.",
          solution: [
            `Facteur de modulation :$$1 ${sg(g)} ${sg(h)} = ${fr((100 + som) / 100, 2)}$$`,
            `Seuil du projet :$$${p.base} \\times ${fr((100 + som) / 100, 2)} = ${fr(max, 1)}$$en kWh/(m²·an).`,
            som > 0 ? "La somme des modulations est positive : le seuil est plus élevé que la valeur moyenne, donc moins sévère." : "La somme des modulations est négative : le seuil est plus bas que la valeur moyenne, donc plus sévère."
          ]
        };
      }
    },
    {
      titre: "Émissions évitées par une rénovation",
      source: null,
      generate() {
        const m = v => fr(v, 0).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
        const p = pick([
          { t: "une maison des années 1980", q: [80, 140] },
          { t: "une petite copropriété de huit logements", q: [450, 700] },
          { t: "un groupe scolaire", q: [900, 1600] }
        ]);
        const q = 100 * rand(p.q[0], p.q[1]);
        const eta = pick([0.8, 0.85, 0.9]), cop = randFloat(2.8, 3.6, 1);
        const eg = Math.round(q / eta), ee = Math.round(q / cop);
        const cg = Math.round(eg * 0.227), ce = Math.round(ee * 0.079);
        const r = cg - ce;
        return {
          statement: `Samir propose de remplacer la chaudière à gaz d'${p.t} par une pompe à chaleur. Les besoins de chaleur sont de ${nb(q)} kWh par an. La chaudière a un rendement annuel de ${nb(eta, 2)}. La pompe à chaleur aurait un coefficient de performance saisonnier de ${nb(cop, 1)}.<br/><br/>Son étude retient 0,227 kg d'équivalent CO₂ par kWh de gaz et 0,079 kg par kWh d'électricité utilisée pour le chauffage. Il veut chiffrer le gain pour le client.<br/><br/><strong>Quelle masse de CO₂ équivalent est évitée chaque année, en kg, arrondie à l'unité ?</strong>`,
          answer: r, tolerance: Math.max(3, 0.01 * r), unit: 'kg',
          pieges: [q * 0.227 - q * 0.079, eg * 0.227, q * eta * 0.227 - ee * 0.079],
          hint: "Calcule d'abord l'énergie finale consommée par chaque générateur : besoins divisés par le rendement ou par le coefficient de performance. Multiplie ensuite par le facteur d'émission.",
          solution: [
            `Gaz consommé par la chaudière :$$\\dfrac{${m(q)}}{${fr(eta, 2)}} = ${m(eg)}\\ \\text{kWh}$$`,
            `Électricité consommée par la pompe à chaleur :$$\\dfrac{${m(q)}}{${fr(cop, 1)}} = ${m(ee)}\\ \\text{kWh}$$`,
            `Émissions annuelles :$$\\begin{aligned} m_{\\text{gaz}} &= ${m(eg)} \\times 0{,}227 = ${m(cg)}\\ \\text{kg} \\\\[4pt] m_{\\text{élec}} &= ${m(ee)} \\times 0{,}079 = ${m(ce)}\\ \\text{kg} \\end{aligned}$$`,
            `Masse évitée :$$${m(cg)} - ${m(ce)} = ${m(r)}\\ \\text{kg}$$`
          ]
        };
      }
    },
    {
      titre: "Rendre un immeuble de bureaux conforme",
      type: 'libre',
      source: "D'après le sujet de BTS FED, session 2020",
      enonce: "Un immeuble de bureaux de 6 288 m² a été étudié avec la réglementation thermique 2012, qui a précédé la RE2020. L'étude donne un Cep de 115 kWh/(m²·an), pour un maximum de 110. Dans cette réglementation, 1 kWh d'électricité compte pour 2,58 kWh d'énergie primaire.<br/><br/>Le projet prévoit 250 ventilo-convecteurs. Le ventilateur de chacun a une puissance de 30 W et fonctionne 3 000 h par an. Le bureau d'études envisage de les remplacer par des panneaux rayonnants, sans ventilateur. Les pompes consommeraient alors 1,5 kWh/(m²·an) d'énergie primaire en plus, et une meilleure régulation ferait gagner 0,7 kWh/(m²·an).<br/><br/><strong>1. Le projet initial est-il conforme pour le Cep ?<br/>2. Calcule la consommation électrique annuelle des ventilateurs, puis leur énergie primaire.<br/>3. Quelle part du Cep ces ventilateurs représentent-ils ?<br/>4. Calcule le nouveau Cep et conclus.</strong>",
      correction: [
        "<strong>1.</strong> Le Cep du projet, 115, dépasse le maximum de 110 : le projet initial n'est pas conforme.",
        "<strong>2.</strong> Énergie finale des ventilateurs, avec 30 W = 0,030 kW :$$\\begin{aligned} E_{\\text{f}} &= 250 \\times 0{,}030 \\times 3000 \\\\[4pt] E_{\\text{f}} &= 22\\,500\\ \\text{kWh/an} \\end{aligned}$$Énergie primaire :$$E_{\\text{p}} = 2{,}58 \\times 22\\,500 = 58\\,050\\ \\text{kWh/an}$$",
        "<strong>3.</strong> Rapportée à la surface :$$\\dfrac{58\\,050}{6288} = 9{,}2\\ \\text{kWh/(m}^2\\text{·an)}$$",
        "<strong>4.</strong> On retire les ventilateurs, on ajoute les pompes, puis on retire le gain de régulation :$$\\begin{aligned} C_{\\text{ep}} &= 115 - 9{,}2 + 1{,}5 - 0{,}7 \\\\[4pt] C_{\\text{ep}} &= 106{,}6 \\end{aligned}$$Le résultat, en kWh/(m²·an), est inférieur à 110 : la solution avec panneaux rayonnants respecte le seuil."
      ]
    },
    {
      titre: "Changer la classe DPE d'un appartement",
      type: 'libre',
      source: null,
      enonce: "Le propriétaire d'un appartement de 65 m² veut le remettre en location. Un diagnostic est réalisé en février 2027. L'appartement consomme par an 15 600 kWh de gaz et 650 kWh d'électricité, en énergie finale. Ses émissions sont de 55 kg d'équivalent CO₂ par m² et par an.<br/><br/>Après isolation et pose d'une pompe à chaleur, il ne consommerait plus que 5 000 kWh d'électricité par an, pour 5 kg d'équivalent CO₂ par m².<br/><br/>Le coefficient de conversion est de 1 pour le gaz et de 1,7 pour l'électricité, valeur du DPE à cette date.<br/><br/><strong>1. Détermine la classe actuelle de l'appartement.<br/>2. Peut-il être loué en 2027 ? Et après 2034, sans travaux ?<br/>3. Détermine la classe après travaux et indique le critère qui la fixe.</strong>",
      correction: [
        "<strong>1.</strong> Énergie primaire rapportée à la surface :$$\\begin{aligned} C_{\\text{ep}} &= \\dfrac{1 \\times 15\\,600 + 1{,}7 \\times 650}{65} \\\\[8pt] C_{\\text{ep}} &= \\dfrac{16\\,705}{65} = 257 \\end{aligned}$$en kWh/(m²·an).<br/><br/>Avec 257, l'énergie donne la classe E. Avec 55 kg, les émissions donnent aussi la classe E. L'appartement est en classe E.",
        "<strong>2.</strong> En 2027, seule la classe G est exclue des nouvelles locations : l'appartement peut être loué. La classe E sera concernée à partir de 2034. Sans travaux, il ne pourra alors plus être proposé à une nouvelle location, selon le calendrier en vigueur fin 2026. Une réforme est en discussion : le calendrier est à vérifier avant tout conseil.",
        "<strong>3.</strong> Après travaux :$$C_{\\text{ep}} = \\dfrac{1{,}7 \\times 5000}{65} = 131$$en kWh/(m²·an).<br/><br/>L'énergie donne la classe C, de 110 à moins de 180. Les émissions donnent la classe A, sous 6 kg. Le plus mauvais critère est l'énergie : l'appartement passe en classe C."
      ]
    },
    {
      titre: "Isoler une façade : euros et CO₂",
      type: 'libre',
      source: "D'après le sujet de BTS FED, session 2026",
      enonce: "Une ville rénove un bâtiment et ajoute un mur à ossature bois isolé devant une façade de 1 366 m². Ce mur coûte 150 € TTC par m². Il économise 28 000 kWh de chaleur par an.<br/><br/>Le bâtiment est chauffé par un réseau de chaleur, au prix de 0,05 € TTC par kWh. Ce réseau utilise 80 % de biomasse, qui émet 13 g d'équivalent CO₂ par kWh, et 20 % de gaz naturel, qui en émet 243 g.<br/><br/><strong>1. Calcule l'économie annuelle et le temps de retour de l'investissement.<br/>2. Calcule les émissions du réseau, en g de CO₂ équivalent par kWh.<br/>3. Calcule la masse de CO₂ équivalent évitée en 50 ans, en tonnes.<br/>4. Conclus sur l'intérêt économique et environnemental.</strong>",
      correction: [
        "<strong>1.</strong> Économie annuelle :$$28\\,000 \\times 0{,}05 = 1400\\ \\text{€}$$Investissement :$$1366 \\times 150 = 204\\,900\\ \\text{€}$$Temps de retour :$$\\dfrac{204\\,900}{1400} = 146\\ \\text{ans}$$",
        "<strong>2.</strong> On pondère chaque énergie par sa part :$$0{,}80 \\times 13 + 0{,}20 \\times 243 = 59\\ \\text{g/kWh}$$",
        "<strong>3.</strong> Avec 59 g = 0,059 kg :$$28\\,000 \\times 0{,}059 \\times 50 = 82\\,600\\ \\text{kg}$$soit 82,6 tonnes d'équivalent CO₂.",
        "<strong>4.</strong> Avec un prix de l'énergie constant, l'opération n'est pas rentable par les seules économies : 146 ans dépassent largement la durée de vie prise en compte.<br/><br/>Elle reste utile pour l'environnement et le confort, et elle aide à atteindre les objectifs de réduction de consommation du tertiaire. Le gain en CO₂ est limité parce que le réseau utilise déjà beaucoup de biomasse."
      ]
    }
  ],

  probleme: {
    context: "Une société construit un petit immeuble de logements, avec une surface de référence de 800 m². Le permis est déposé en 2027. Une chaufferie à granulés assure le chauffage et l'eau chaude sanitaire.<br/><br/>L'étude annonce, en énergie finale, 32 000 kWh de bois et 12 000 kWh d'électricité par an. La somme des modulations du Cep et du Cep,nr vaut 0,05. Les émissions de la construction sont de 610 kg d'équivalent CO₂ par m² pour les matériaux et les équipements, et de 52 kg pour le chantier. Le calcul du confort d'été donne 620 °C.h, pour un seuil haut de 1 250 °C.h.<br/><br/>Le seuil d'Ic construction du projet s'obtient en multipliant la valeur moyenne par 1,02, puis en ajoutant 10 kg/m² pour les fondations.",
    tasks: [
      "Calculer le Cep et le Cep,nr du projet.",
      "Calculer les seuils de Cep et de Cep,nr, puis conclure sur ces deux indicateurs.",
      "Vérifier l'Ic construction avec la valeur moyenne de 650 kg/m², valable de 2025 à 2027.",
      "Dire si le confort d'été est conforme et ce que cela change dans l'étude.",
      "Le projet prend du retard et le permis est finalement déposé en 2028. Le palier prévu par le texte est alors de 580 kg/m². Le projet resterait-il conforme ? Proposer une piste."
    ],
    solutions: [
      "Cep, avec 1 pour le bois :$$\\begin{aligned} C_{\\text{ep}} &= \\dfrac{2{,}3 \\times 12\\,000 + 32\\,000}{800} \\\\[8pt] C_{\\text{ep}} &= \\dfrac{59\\,600}{800} = 74{,}5 \\end{aligned}$$Cep,nr, avec 0 pour le bois :$$C_{\\text{ep,nr}} = \\dfrac{2{,}3 \\times 12\\,000}{800} = 34{,}5$$Les deux résultats sont en kWh/(m²·an).",
      "Seuils, avec les valeurs moyennes du logement collectif :$$\\begin{aligned} C_{\\text{ep,max}} &= 85 \\times 1{,}05 = 89{,}3 \\\\[4pt] C_{\\text{ep,nr,max}} &= 70 \\times 1{,}05 = 73{,}5 \\end{aligned}$$Le Cep de 74,5 et le Cep,nr de 34,5 sont inférieurs à leurs seuils : ces deux indicateurs sont respectés.",
      "Émissions du projet :$$610 + 52 = 662\\ \\text{kg/m}^2$$Seuil du projet :$$650 \\times 1{,}02 + 10 = 673\\ \\text{kg/m}^2$$662 est inférieur à 673 : l'indicateur est respecté, avec une marge de 11 kg/m².",
      "620 °C.h est compris entre 350 et 1 250 °C.h. Le confort d'été est conforme.<br/><br/>Un forfait de refroidissement s'ajoute cependant aux consommations. Il faut l'inclure dans le Cep, le Cep,nr et l'Ic énergie. La marge est confortable ici, mais le calcul doit être mis à jour.",
      "Seuil avec le palier de 2028 :$$580 \\times 1{,}02 + 10 = 601{,}6\\ \\text{kg/m}^2$$662 dépasse 601,6 : le projet ne serait plus conforme.<br/><br/>Il faudrait gagner environ 60 kg/m², par exemple avec des planchers ou une isolation à base de bois, ou des matériaux de réemploi."
    ],
    finalAnswer: "Pour un permis déposé en 2027, les indicateurs étudiés sont respectés : Cep de 74,5, Cep,nr de 34,5, Ic construction de 662 kg/m² et DH de 620 °C.h. Il reste à vérifier le Bbio et l'Ic énergie. En 2028, l'Ic construction serait trop élevé : la date du permis compte autant que la qualité du projet."
  }
});
