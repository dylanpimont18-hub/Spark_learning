/* =========================================================
   Spark Learning – data/sujets/gc-sujet-2016.js
   Sujet d'entraînement de génie climatique : Cinéma multisalle
   ========================================================= */

window.SUJETS.push({
  id: 'gc-sujet-2016',
  subject: 'fed',
  title: 'Cinéma multisalle',
  resume: 'Pompes à chaleur réversibles, planchers chauffants et rafraîchissants, centrales d\'air à récupération et toiture photovoltaïque d\'un cinéma.',
  source: 'D\'après le sujet de BTS FED, session 2016',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées.',
  presentation: 'Un cinéma accueille jusqu\'à 580 personnes dans plusieurs salles de projection. Il comprend aussi un hall, une salle de convivialité et des bureaux.<br/><br/>Deux pompes à chaleur réversibles produisent l\'eau chaude et l\'eau glacée. Le hall et les bureaux ont un plancher chauffant et rafraîchissant. Les salles sont traitées par des centrales d\'air. La toiture porte des modules photovoltaïques.<br/><br/>Tu travailles pour le bureau d\'études. Tu dois expliquer le fonctionnement de ces installations et vérifier leur dimensionnement. Les quatre parties sont indépendantes.',
  documents: [
    {
      titre: 'Document 1. Performance énergétique',
      html: '<table><thead><tr><th>Donnée</th><th>Valeur</th></tr></thead><tbody><tr><td>Consommation calculée du projet</td><td>112,34 kWh/m² par an</td></tr><tr><td>Consommation de référence</td><td>214,12 kWh/m² par an</td></tr><tr><td>Surface de calcul</td><td>1 871 m²</td></tr></tbody></table>Ces consommations sont en énergie primaire et ne tiennent pas compte de la production photovoltaïque. Le programme de l\'opération définit deux niveaux de performance :<table><thead><tr><th>Niveau</th><th>Condition</th></tr></thead><tbody><tr><td>Niveau 1</td><td>Consommation inférieure d\'au moins 20 % à la référence</td></tr><tr><td>Niveau 2</td><td>Consommation inférieure d\'au moins 50 % à la référence</td></tr></tbody></table>'
    },
    {
      titre: 'Document 2. Besoins et pompes à chaleur',
      html: '<table><thead><tr><th>Donnée</th><th>Chaud</th><th>Froid</th></tr></thead><tbody><tr><td>Besoin maximal</td><td>150 kW</td><td>100 kW</td></tr><tr><td>Puissance installée minimale demandée</td><td>175 kW</td><td>115 kW</td></tr><tr><td>Puissance d\'une pompe à chaleur</td><td>95,4 kW</td><td>92,4 kW</td></tr></tbody></table>Les deux pompes à chaleur sont identiques. Le besoin de chaud est calculé cinéma vide. On compte 100 W de chaleur par spectateur.'
    },
    {
      titre: 'Document 3. Schéma de production et de distribution',
      html: `Chaque trait représente un aller et un retour. La hauteur des raccordements sur les ballons n'est pas représentée.<svg viewBox="0 0 360 300" role="img" aria-labelledby="ci1-t ci1-d"><title id="ci1-t">Production et distribution de l'eau chaude et de l'eau glacée</title><desc id="ci1-d">Deux pompes à chaleur alimentent chacune, par une vanne à trois voies, le ballon d'eau glacée ou le ballon d'eau chaude. Les ventilo-convecteurs sont reliés aux deux ballons. Les planchers sont reliés aux deux ballons par les vannes Va et Vb.</desc>
<path class="trait-doux" d="M65 130V36M295 130V36M65 104H295M180 104V84M80 250V180M280 250V180M80 226H205V160H250M280 206H155V160H110"/>
<rect class="point" x="20" y="10" width="320" height="28"/>
<text class="texte" x="180" y="29" font-size="13" text-anchor="middle">Ventilo-convecteurs et centrales d'air</text>
<rect class="point" x="120" y="56" width="120" height="28"/>
<text class="texte" x="180" y="75" font-size="13" text-anchor="middle">Planchers</text>
<path class="point" d="M102 98V110L118 98V110Z"/>
<path class="point" d="M242 98V110L258 98V110Z"/>
<text class="texte" x="110" y="124" font-size="13" text-anchor="middle">Vb</text>
<text class="texte" x="250" y="124" font-size="13" text-anchor="middle">Va</text>
<circle class="trait-doux" cx="65" cy="104" r="1.5"/>
<circle class="trait-doux" cx="295" cy="104" r="1.5"/>
<circle class="trait-doux" cx="180" cy="104" r="1.5"/>
<rect class="point" x="20" y="130" width="90" height="50"/>
<text class="texte" x="65" y="151" font-size="13" text-anchor="middle">Ballon</text>
<text class="texte" x="65" y="167" font-size="13" text-anchor="middle">eau glacée</text>
<rect class="point" x="250" y="130" width="90" height="50"/>
<text class="texte" x="295" y="151" font-size="13" text-anchor="middle">Ballon</text>
<text class="texte" x="295" y="167" font-size="13" text-anchor="middle">eau chaude</text>
<path class="point" d="M74 218H86L74 234H86Z"/>
<path class="point" d="M80 226L89 220V232Z"/>
<path class="point" d="M274 198H286L274 214H286Z"/>
<path class="point" d="M280 206L271 200V212Z"/>
<text class="texte" x="68" y="231" font-size="13" text-anchor="end">V1</text>
<text class="texte" x="292" y="211" font-size="13">V2</text>
<rect class="point" x="35" y="250" width="90" height="34"/>
<text class="texte" x="80" y="272" font-size="13" text-anchor="middle">PAC 1</text>
<rect class="point" x="235" y="250" width="90" height="34"/>
<text class="texte" x="280" y="272" font-size="13" text-anchor="middle">PAC 2</text>
<path class="trait-doux" d="M76 197L80 190L84 197"/>
<path class="trait-doux" d="M276 197L280 190L284 197"/>
<path class="trait-doux" d="M239 156L246 160L239 164"/>
<path class="trait-doux" d="M121 156L114 160L121 164"/>
<path class="trait-doux" d="M61 67L65 60L69 67"/>
<path class="trait-doux" d="M291 67L295 60L299 67"/>
<path class="trait-doux" d="M143 100L150 104L143 108"/>
<path class="trait-doux" d="M217 100L210 104L217 108"/>
<path class="trait-doux" d="M176 95L180 88L184 95"/>
</svg>La PAC 1 produit en priorité de l'eau glacée, la PAC 2 en priorité de l'eau chaude. Les ventilo-convecteurs ont quatre tubes : deux pour l'eau chaude et deux pour l'eau glacée. Les planchers n'en ont que deux.`
    },
    {
      titre: 'Document 4. Circuit des planchers',
      html: `<svg viewBox="0 0 360 216" role="img" aria-labelledby="ci2-t ci2-d"><title id="ci2-t">Circuit des planchers</title><desc id="ci2-d">L'eau arrive par la vanne de mélange V3, puis la pompe P et la sonde de départ. Elle alimente deux boucles, chacune avec une vanne a et une vanne b. En bout de réseau, une vanne c relie le départ au retour. Une partie du retour revient à la vanne V3.</desc>
<path class="trait-doux" d="M10 64H335V184H10M60 184V64M195 64V184M270 64V184M148 64V44"/>
<path class="point" d="M52 58V70L68 58V70Z"/>
<path class="point" d="M60 64L54 73H66Z"/>
<circle class="point" cx="106" cy="64" r="9"/>
<path class="trait" d="M101.68 56.8L115 64L101.68 71.2"/>
<circle class="point" cx="148" cy="34" r="10"/>
<text class="texte" x="148" y="39" font-size="13" text-anchor="middle">T</text>
<text class="texte" x="60" y="48" font-size="13" text-anchor="middle">V3</text>
<text class="texte" x="106" y="48" font-size="13" text-anchor="middle">P</text>
<path class="point" d="M189 84H201L189 100H201Z"/>
<rect class="point" x="163" y="110" width="64" height="26"/>
<text class="texte" x="195" y="128" font-size="13" text-anchor="middle">Boucle 1</text>
<path class="point" d="M189 150H201L189 166H201Z"/>
<path class="point" d="M264 84H276L264 100H276Z"/>
<rect class="point" x="238" y="110" width="64" height="26"/>
<text class="texte" x="270" y="128" font-size="13" text-anchor="middle">Boucle 2</text>
<path class="point" d="M264 150H276L264 166H276Z"/>
<path class="point" d="M329 116H341L329 132H341Z"/>
<circle class="trait-doux" cx="60" cy="184" r="1.5"/>
<circle class="trait-doux" cx="195" cy="64" r="1.5"/>
<circle class="trait-doux" cx="270" cy="64" r="1.5"/>
<circle class="trait-doux" cx="195" cy="184" r="1.5"/>
<circle class="trait-doux" cx="270" cy="184" r="1.5"/>
<text class="accent" x="207" y="97" font-size="13">a</text>
<text class="accent" x="207" y="163" font-size="13">b</text>
<text class="accent" x="282" y="97" font-size="13">a</text>
<text class="accent" x="282" y="163" font-size="13">b</text>
<text class="accent" x="346" y="129" font-size="13">c</text>
<path class="trait-doux" d="M33 60L40 64L33 68"/>
<path class="trait-doux" d="M167 60L174 64L167 68"/>
<path class="trait-doux" d="M137 180L130 184L137 188"/>
<path class="trait-doux" d="M31 180L24 184L31 188"/>
<path class="trait-doux" d="M56 127L60 120L64 127"/>
<path class="trait-doux" d="M331 83L335 90L339 83"/>
<text class="texte" x="28" y="48" font-size="13" text-anchor="middle">Départ</text>
<text class="texte" x="32" y="204" font-size="13" text-anchor="middle">Retour</text>
</svg>La vanne V3 est motorisée. Chaque vanne a est commandée par le thermostat de sa pièce. La vanne b se règle à la mise en service. La vanne c s'ouvre quand la pression entre le départ et le retour dépasse sa valeur de réglage.<br/><br/>L'été, l'eau part à 16 °C et revient à 21 °C.`
    },
    {
      titre: 'Document 5. Pression de vapeur saturante',
      html: '<table><thead><tr><th>Température</th><th>Pression</th></tr></thead><tbody><tr><td>12 °C</td><td>1 402 Pa</td></tr><tr><td>13 °C</td><td>1 497 Pa</td></tr><tr><td>14 °C</td><td>1 598 Pa</td></tr><tr><td>16 °C</td><td>1 818 Pa</td></tr><tr><td>18 °C</td><td>2 064 Pa</td></tr><tr><td>20 °C</td><td>2 339 Pa</td></tr><tr><td>28 °C</td><td>3 780 Pa</td></tr></tbody></table>Pression partielle de vapeur : $p_v = \\varphi \\times p_{vs}$, où $\\varphi$ est l\'humidité relative. Au point de rosée, $p_{vs}$ est égale à $p_v$.'
    },
    {
      titre: 'Document 6. Commande de la pompe des planchers',
      html: `<svg viewBox="0 0 360 92" role="img" aria-labelledby="ci3-t ci3-d"><title id="ci3-t">Commande de la pompe</title><desc id="ci3-d">Les contacts R1, R2 et R3 sont en série avec la bobine K entre la phase et le neutre.</desc>
<path class="trait-doux" d="M24 60H56M84 60H126M154 60H196M224 60H262M298 60H336"/>
<path class="trait" d="M56 60L83 46"/>
<text class="texte" x="70" y="34" font-size="13" text-anchor="middle">R1</text>
<path class="trait" d="M126 60L153 46"/>
<text class="texte" x="140" y="34" font-size="13" text-anchor="middle">R2</text>
<path class="trait" d="M196 60L223 46"/>
<text class="texte" x="210" y="34" font-size="13" text-anchor="middle">R3</text>
<rect class="point" x="262" y="48" width="36" height="24"/>
<text class="texte" x="280" y="65" font-size="13" text-anchor="middle">K</text>
<text class="texte" x="14" y="65" font-size="13" text-anchor="middle">L</text>
<text class="texte" x="346" y="65" font-size="13" text-anchor="middle">N</text>
</svg><table><thead><tr><th>Contact</th><th>Position</th></tr></thead><tbody><tr><td>R1</td><td>Fermé si le débit d'eau est suffisant</td></tr><tr><td>R2</td><td>Fermé si la température de l'eau ne dépasse pas la limite réglée</td></tr><tr><td>R3</td><td>Fermé s'il n'y a pas de risque de condensation</td></tr></tbody></table>La bobine K commande la mise en marche de la pompe.`
    },
    {
      titre: 'Document 7. Centrales d\'air des salles',
      html: 'Chaque salle a sa centrale d\'air, avec un caisson de mélange et un récupérateur que l\'on peut contourner. Le débit total soufflé est de 5 volumes de la salle par heure. Le besoin maximal d\'air neuf est de 1 volume par heure.<br/><br/>On prend une efficacité de 50 % pour le récupérateur. En hiver, l\'air extérieur est à −5 °C et l\'air repris à 20 °C.'
    },
    {
      titre: 'Document 8. Énergie de la centrale du hall',
      html: 'La centrale du hall fonctionne toute la saison de chauffe. La consigne est de 15 °C de 0 h à 10 h et de 20 °C de 10 h à 24 h. Par 5 °C dehors :<table><thead><tr><th>Période</th><th>Jours</th><th>Puissance de la batterie</th><th>Puissance récupérée</th></tr></thead><tbody><tr><td>0 h à 10 h</td><td>10</td><td>11,0 kW</td><td>10,0 kW</td></tr><tr><td>10 h à 24 h</td><td>10</td><td>17,1 kW</td><td>15,4 kW</td></tr></tbody></table>Énergie sur la saison, en kWh :<table><thead><tr><th>Air extérieur</th><th>Batterie, 0 h à 10 h</th><th>Batterie, 10 h à 24 h</th><th>Récupérée, 0 h à 10 h</th><th>Récupérée, 10 h à 24 h</th></tr></thead><tbody><tr><td>de −5 à 4 °C</td><td>9 614</td><td>8 114</td><td>8 740</td><td>7 295</td></tr><tr><td>5 °C</td><td>à calculer</td><td>à calculer</td><td>à calculer</td><td>à calculer</td></tr><tr><td>de 6 à 19 °C</td><td>6 193</td><td>33 631</td><td>5 630</td><td>30 246</td></tr></tbody></table>'
    },
    {
      titre: 'Document 9. Régulation de la centrale du hall',
      html: 'Le régulateur mesure les températures de reprise et de soufflage, ainsi que les pressions de soufflage et d\'extraction. Il reçoit trois défauts : antigel, ventilation et filtres.<br/><br/>Il règle la vanne à trois voies de la batterie et la vitesse des deux ventilateurs. Il commande en tout ou rien le volet de contournement du récupérateur, le volet d\'air neuf et la marche de la ventilation. Un compteur électrique lui envoie des impulsions.'
    },
    {
      titre: 'Document 10. Installation photovoltaïque',
      html: `<svg viewBox="0 0 360 214" role="img" aria-labelledby="ci4-t ci4-d"><title id="ci4-t">Caractéristique courant-tension d'un module</title><desc id="ci4-d">Le courant part de la valeur A à tension nulle, reste presque constant, puis chute à zéro pour la tension D. Le point E, de courant B et de tension C, donne la puissance maximale.</desc>
<path class="axe" d="M50 18V180H350"/>
<path class="trait" d="M50 46L230 48C262 49 274 58 280 70L320 180"/>
<path class="pointille" d="M50 58H270V180"/>
<circle class="point" cx="270" cy="58" r="4"/>
<text class="accent" x="42" y="46" font-size="13" text-anchor="end">A</text>
<text class="accent" x="42" y="64" font-size="13" text-anchor="end">B</text>
<text class="accent" x="270" y="198" font-size="13" text-anchor="middle">C</text>
<text class="accent" x="320" y="198" font-size="13" text-anchor="middle">D</text>
<text class="accent" x="278" y="54" font-size="13">E</text>
<text class="texte-doux" x="58" y="22" font-size="13">Courant (A)</text>
<text class="texte-doux" x="230" y="198" font-size="13" text-anchor="end">Tension (V)</text>
</svg>Caractéristiques d'un module :<table><thead><tr><th>Grandeur</th><th>Valeur</th></tr></thead><tbody><tr><td>Puissance maximale</td><td>270 W</td></tr><tr><td>Tension à puissance maximale</td><td>31,7 V</td></tr><tr><td>Courant à puissance maximale</td><td>8,45 A</td></tr><tr><td>Tension à vide</td><td>38,3 V</td></tr><tr><td>Courant de court-circuit</td><td>8,76 A</td></tr></tbody></table>Composition des champs :<table><thead><tr><th>Champ</th><th>Chaînes</th><th>Modules par chaîne</th></tr></thead><tbody><tr><td>1</td><td>4</td><td>22</td></tr><tr><td>2</td><td>3</td><td>19</td></tr><tr><td>3</td><td>1</td><td>15</td></tr></tbody></table>La tension d'entrée des onduleurs ne doit jamais dépasser 1 000 V.`
    },
    {
      titre: 'Document 11. Pertes et données économiques',
      html: 'Les pertes sont données pour une année.<table><thead><tr><th>Étape</th><th>Donnée</th><th>Valeur</th></tr></thead><tbody><tr><td>1</td><td>Rayonnement reçu à l\'horizontale</td><td>1 365,5 kWh/m²</td></tr><tr><td>1</td><td>Pertes : ombres, angle d\'incidence, incertitude météo, encrassement</td><td>56,7 ; 23,3 ; 47,8 ; 27,3 kWh/m²</td></tr><tr><td>2</td><td>Énergie des modules avant pertes</td><td>52 278,3 kWh</td></tr><tr><td>2</td><td>Pertes : vieillissement, température, écarts entre modules</td><td>273,7 ; 2 193,4 ; 1 045,8 kWh</td></tr><tr><td>3</td><td>Pertes : câbles continus, câbles alternatifs, onduleurs</td><td>521,9 ; 483,0 ; 1 013,7 kWh</td></tr></tbody></table>Prix de l\'installation : 99 000 € hors taxes, avec une remise de 5 % après négociation. Le client récupère la TVA.<br/>Tarif d\'achat garanti pendant 20 ans : 0,1727 € par kWh. Charges : 168 € par an.<br/>Pour le projet, 1 kWh d\'électricité produite compte pour 2,58 kWh d\'énergie primaire.'
    }
  ],
  parties: [
    {
      titre: 'Production de chaud et de froid',
      intro: 'Deux pompes à chaleur réversibles alimentent un ballon d\'eau chaude et un ballon d\'eau glacée.',
      questions: [
        {
          enonce: 'Calcule l\'écart entre la consommation du projet et la référence, en pourcentage. Quel niveau de performance le bâtiment atteint-il sans la production photovoltaïque ?',
          documents: [0],
          points: 0.75,
          correction: [
            'Écart à la référence :$$\\begin{aligned} \\dfrac{214{,}12 - 112{,}34}{214{,}12} &= \\dfrac{101{,}78}{214{,}12} \\\\[8pt] \\dfrac{101{,}78}{214{,}12} &\\approx 0{,}475 = 47{,}5\\ \\% \\end{aligned}$$',
            '47,5 % est supérieur à 20 % mais inférieur à 50 %. Le bâtiment atteint le niveau 1. Il manque peu pour atteindre le niveau 2.'
          ]
        },
        {
          enonce: 'Calcule, en chaud puis en froid, la part du besoin maximal couverte par une seule pompe à chaleur. Vérifie que les deux machines ensemble respectent la puissance minimale demandée.',
          documents: [1],
          points: 1,
          correction: [
            'En chaud, avec une machine :$$\\begin{aligned} \\dfrac{95{,}4}{150} &\\approx 0{,}64 = 64\\ \\% \\end{aligned}$$',
            'En froid, avec une machine :$$\\begin{aligned} \\dfrac{92{,}4}{100} &\\approx 0{,}92 = 92\\ \\% \\end{aligned}$$',
            'Avec les deux machines :$$\\begin{aligned} P_{\\text{chaud}} &= 2 \\times 95{,}4 = 190{,}8\\ \\text{kW} \\\\[8pt] P_{\\text{froid}} &= 2 \\times 92{,}4 = 184{,}8\\ \\text{kW} \\end{aligned}$$',
            '190,8 kW dépasse 175 kW et 184,8 kW dépasse 115 kW : la demande est respectée.'
          ]
        },
        {
          enonce: 'Le cinéma est complet par grand froid. Calcule la puissance de chauffage encore nécessaire. Une seule pompe à chaleur suffit-elle ?',
          documents: [1],
          points: 0.75,
          correction: [
            'Chaleur apportée par les spectateurs :$$\\begin{aligned} P_{\\text{occ}} &= 580 \\times 100 \\\\[8pt] P_{\\text{occ}} &= 58\\,000\\ \\text{W} = 58\\ \\text{kW} \\end{aligned}$$',
            'Puissance encore nécessaire :$$\\begin{aligned} P &= 150 - 58 = 92\\ \\text{kW} \\end{aligned}$$',
            '92 kW est inférieur à 95,4 kW : une seule machine suffit, de justesse. La seconde sert surtout à chauffer le bâtiment vide avant les séances.'
          ]
        },
        {
          enonce: 'Décris le fonctionnement de la production en hiver, en mi-saison et en été. Précise le rôle des vannes V1 et V2.',
          documents: [2],
          points: 1,
          correction: [
            'Hiver : la PAC 2 chauffe le ballon d\'eau chaude. Si elle ne suffit pas, la PAC 1 passe en mode chaud et la vanne V1 l\'envoie vers le ballon d\'eau chaude.',
            'Été : la PAC 1 refroidit le ballon d\'eau glacée. Si elle ne suffit pas, la PAC 2 passe en mode froid et la vanne V2 l\'envoie vers le ballon d\'eau glacée.',
            'Mi-saison : la PAC 1 produit du froid et la PAC 2 du chaud, en même temps. Certaines salles peuvent être chauffées pendant que d\'autres sont rafraîchies.',
            'Les vannes V1 et V2 dirigent donc chaque machine vers l\'un ou l\'autre ballon. Elles permettent aussi à une machine de remplacer l\'autre en cas de panne.'
          ]
        },
        {
          enonce: 'Pourquoi avoir deux ballons séparés alors que les machines sont réversibles ? À quelle hauteur prélève-t-on l\'eau envoyée aux émetteurs dans chaque ballon ? Justifie.',
          documents: [2],
          points: 0.75,
          correction: [
            'Avec deux ballons, on dispose d\'eau chaude et d\'eau glacée en même temps. C\'est indispensable en mi-saison. On évite aussi de refroidir puis de réchauffer toute l\'eau d\'un ballon unique.',
            'L\'eau chaude est plus légère : elle monte. On la prélève en haut du ballon d\'eau chaude.',
            'L\'eau froide est plus lourde : elle descend. On la prélève en bas du ballon d\'eau glacée.'
          ]
        },
        {
          enonce: 'La puissance installée doit dépasser un peu le besoin. Donne une raison de ce surdimensionnement et une raison de le limiter. Quel est le rôle d\'un ballon tampon à quatre raccordements ?',
          documents: [1],
          points: 0.75,
          correction: [
            'Raison : la réserve de puissance permet de revenir plus vite à la consigne après un arrêt.',
            'Limite : une machine trop puissante démarre et s\'arrête sans cesse, ce qui use le compresseur. Elle coûte aussi plus cher et demande un plus gros ballon.',
            'Le ballon ajoute un volume d\'eau : les machines fonctionnent plus longtemps à chaque démarrage. Avec quatre raccordements, il sépare aussi les deux circuits, comme une bouteille de découplage. Le débit des machines ne dépend plus de celui des émetteurs.'
          ]
        }
      ]
    },
    {
      titre: 'Planchers chauffants et rafraîchissants',
      intro: 'Le même tube reçoit de l\'eau chaude en hiver et de l\'eau glacée en été.',
      questions: [
        {
          enonce: 'Donne la position des vannes Va et Vb en hiver et en été. Pourquoi ces vannes sont-elles nécessaires pour les planchers et pas pour les ventilo-convecteurs ?',
          documents: [2],
          points: 0.75,
          correction: [
            '<table><thead><tr><th>Saison</th><th>Va, côté eau chaude</th><th>Vb, côté eau glacée</th></tr></thead><tbody><tr><td>Hiver</td><td>Ouverte</td><td>Fermée</td></tr><tr><td>Été</td><td>Fermée</td><td>Ouverte</td></tr></tbody></table>',
            'Les planchers n\'ont qu\'un aller et un retour. L\'eau chaude et l\'eau glacée passent dans les mêmes tubes : il faut choisir l\'une ou l\'autre.',
            'Les ventilo-convecteurs ont deux tubes pour l\'eau chaude et deux pour l\'eau glacée. Ils n\'ont pas besoin de ce basculement.'
          ]
        },
        {
          enonce: 'Quelles précautions faut-il prendre pour automatiser le passage du chaud au froid ?',
          documents: [2],
          points: 0.5,
          correction: [
            'Les vannes Va et Vb ne doivent jamais être ouvertes ensemble, sinon l\'eau chaude et l\'eau glacée se mélangent.',
            'Il faut une zone neutre assez large entre la consigne de chauffage et la consigne de rafraîchissement, et une temporisation. Le plancher réagit lentement : sans cela, l\'installation chaufferait puis refroidirait le même jour, avec un gaspillage d\'énergie.'
          ]
        },
        {
          enonce: 'Explique le rôle de la vanne V3 en hiver. Pourquoi lui associer une pompe à vitesse variable ? Donne le rôle des vannes a, b et c.',
          documents: [3],
          points: 1,
          correction: [
            'La vanne V3 mélange l\'eau du ballon et l\'eau de retour. Elle règle la température de départ selon la température extérieure (loi d\'eau).',
            'Quand une pièce est assez chaude, par exemple grâce au soleil, sa vanne a se ferme. Le débit nécessaire diminue et la pompe ralentit : elle consomme moins.',
            '<table><thead><tr><th>Vanne</th><th>Nom</th><th>Rôle</th></tr></thead><tbody><tr><td>a</td><td>Vanne thermostatique ou motorisée</td><td>Règle la température de la pièce</td></tr><tr><td>b</td><td>Vanne d\'équilibrage</td><td>Donne à chaque boucle le débit prévu</td></tr><tr><td>c</td><td>Vanne de décharge</td><td>S\'ouvre si beaucoup de vannes a sont fermées. Elle limite la pression et garde un débit minimal</td></tr></tbody></table>'
          ]
        },
        {
          enonce: 'En été, l\'air du hall est à 28 °C avec une humidité relative de 40 %. Calcule la pression partielle de vapeur $p_v$, puis trouve la température de rosée. L\'eau à 16 °C présente-t-elle un risque de condensation ?',
          documents: [3, 4],
          points: 1,
          correction: [
            'Pression partielle de vapeur :$$\\begin{aligned} p_v &= 0{,}40 \\times 3\\,780 = 1\\,512\\ \\text{Pa} \\end{aligned}$$',
            '1 512 Pa se trouve entre 1 497 Pa (13 °C) et 1 598 Pa (14 °C) :$$\\begin{aligned} \\theta_r &= 13 + \\dfrac{1\\,512 - 1\\,497}{1\\,598 - 1\\,497} \\\\[8pt] \\theta_r &\\approx 13{,}1\\ \\text{°C} \\end{aligned}$$',
            'L\'eau à 16 °C reste plus chaude que le point de rosée. Il n\'y a pas de risque de condensation.'
          ]
        },
        {
          enonce: 'L\'air reste à 28 °C. À partir de quelle humidité relative la condensation devient-elle possible au contact d\'une surface à 16 °C ? Propose une protection.',
          documents: [3, 4],
          points: 0.5,
          correction: [
            'La condensation commence quand le point de rosée atteint 16 °C, donc quand $p_v = 1\\,818\\ \\text{Pa}$ :$$\\begin{aligned} \\varphi &= \\dfrac{1\\,818}{3\\,780} \\approx 0{,}48 = 48\\ \\% \\end{aligned}$$',
            'Au-delà de 48 %, la condensation est possible. C\'est fréquent par temps orageux ou avec beaucoup de monde.',
            'Protection : une sonde d\'humidité relève la température de départ au-dessus du point de rosée, et un détecteur de condensation arrête la pompe en dernier recours.'
          ]
        },
        {
          enonce: 'Donne les conditions nécessaires au fonctionnement de la pompe et l\'équation logique de K. Que se passe-t-il si le plancher devient trop froid par temps humide ?',
          documents: [5],
          points: 0.75,
          correction: [
            'Les trois contacts sont en série. Il faut donc en même temps un débit d\'eau suffisant, une eau qui n\'est pas trop chaude et aucun risque de condensation :$$\\begin{aligned} K &= R1 \\cdot R2 \\cdot R3 \\end{aligned}$$',
            'Si un risque de condensation apparaît, R3 s\'ouvre. La bobine K n\'est plus alimentée et la pompe s\'arrête. L\'eau glacée ne circule plus dans le plancher.'
          ]
        }
      ]
    },
    {
      titre: 'Ventilation et récupération de chaleur',
      intro: 'Le nombre de spectateurs change beaucoup d\'une séance à l\'autre.',
      questions: [
        {
          enonce: 'Quel est l\'intérêt d\'associer un caisson de mélange et un récupérateur de chaleur dans la centrale d\'une salle ?',
          documents: [6],
          points: 0.75,
          correction: [
            'Salle peu remplie : le besoin d\'air neuf est faible. Le caisson de mélange recycle une grande partie de l\'air déjà à bonne température.',
            'Salle pleine : il faut beaucoup d\'air neuf, et donc rejeter autant d\'air chaud. Le récupérateur prend la chaleur de l\'air rejeté pour préchauffer l\'air neuf.',
            'Les deux équipements se complètent et limitent la puissance de chauffage dans tous les cas.'
          ]
        },
        {
          enonce: 'La salle est pleine : on souffle 1 volume d\'air neuf et 4 volumes d\'air recyclé. Calcule la température de l\'air neuf après le récupérateur, puis celle du mélange, par −5 °C dehors.',
          documents: [6],
          points: 1,
          correction: [
            'Air neuf après le récupérateur :$$\\begin{aligned} \\theta_1 &= -5 + 0{,}50 \\times (20 - (-5)) \\\\[8pt] \\theta_1 &= -5 + 12{,}5 = 7{,}5\\ \\text{°C} \\end{aligned}$$',
            'Air mélangé :$$\\begin{aligned} \\theta_m &= \\dfrac{1 \\times 7{,}5 + 4 \\times 20}{5} \\\\[8pt] \\theta_m &= \\dfrac{87{,}5}{5} = 17{,}5\\ \\text{°C} \\end{aligned}$$',
            'Il reste seulement 2,5 °C à gagner pour souffler à la température de la salle.'
          ]
        },
        {
          enonce: 'La centrale souffle 5 volumes par heure, alors qu\'un seul suffit pour l\'hygiène. Le récupérateur peut aussi être contourné. Quel est l\'intérêt de ces deux choix en mi-saison et en été ?',
          documents: [6],
          points: 0.5,
          correction: [
            'Quand l\'air extérieur est plus frais que la salle, on peut souffler jusqu\'à 5 volumes d\'air neuf par heure. Il rafraîchit la salle sans pompe à chaleur : c\'est le rafraîchissement gratuit.',
            'Il faut alors contourner le récupérateur, sinon l\'air rejeté réchaufferait l\'air neuf.'
          ]
        },
        {
          enonce: 'Le bureau d\'études applique un coefficient de foisonnement de 0,56 au hall et à la salle de convivialité. Que signifie ce coefficient ?',
          documents: [],
          points: 0.25,
          correction: [
            'Tous les besoins ne sont pas au maximum en même temps. On retient ici 56 % de la somme des besoins maximaux.',
            'Ce choix est logique pour des lieux de passage : les spectateurs sont soit dans le hall, soit dans les salles.'
          ]
        },
        {
          enonce: 'Calcule les quatre énergies qui manquent par 5 °C dehors. Déduis-en l\'énergie fournie par la batterie et l\'énergie récupérée sur toute la saison. Quelle part du besoin le récupérateur couvre-t-il ?',
          documents: [7],
          points: 1.25,
          correction: [
            'Par 5 °C, énergie fournie par la batterie :$$\\begin{aligned} E_1 &= 11{,}0 \\times 10 \\times 10 = 1\\,100\\ \\text{kWh} \\\\[8pt] E_2 &= 17{,}1 \\times 14 \\times 10 = 2\\,394\\ \\text{kWh} \\end{aligned}$$',
            'Par 5 °C, énergie récupérée :$$\\begin{aligned} E_3 &= 10{,}0 \\times 10 \\times 10 = 1\\,000\\ \\text{kWh} \\\\[8pt] E_4 &= 15{,}4 \\times 14 \\times 10 = 2\\,156\\ \\text{kWh} \\end{aligned}$$',
            'Batterie, sur la saison :$$\\begin{aligned} E_{\\text{nuit}} &= 9\\,614 + 1\\,100 + 6\\,193 \\\\[8pt] E_{\\text{nuit}} &= 16\\,907\\ \\text{kWh} \\\\[8pt] E_{\\text{jour}} &= 8\\,114 + 2\\,394 + 33\\,631 \\\\[8pt] E_{\\text{jour}} &= 44\\,139\\ \\text{kWh} \\\\[8pt] E_{\\text{bat}} &= 16\\,907 + 44\\,139 \\\\[8pt] E_{\\text{bat}} &= 61\\,046\\ \\text{kWh} \\end{aligned}$$',
            'Récupérateur, sur la saison :$$\\begin{aligned} E\'_{\\text{nuit}} &= 8\\,740 + 1\\,000 + 5\\,630 \\\\[8pt] E\'_{\\text{nuit}} &= 15\\,370\\ \\text{kWh} \\\\[8pt] E\'_{\\text{jour}} &= 7\\,295 + 2\\,156 + 30\\,246 \\\\[8pt] E\'_{\\text{jour}} &= 39\\,697\\ \\text{kWh} \\\\[8pt] E_{\\text{réc}} &= 15\\,370 + 39\\,697 \\\\[8pt] E_{\\text{réc}} &= 55\\,067\\ \\text{kWh} \\end{aligned}$$',
            'Part couverte par le récupérateur :$$\\begin{aligned} \\dfrac{55\\,067}{61\\,046 + 55\\,067} &\\approx 0{,}474 \\end{aligned}$$',
            'Le récupérateur couvre environ 47 % du besoin. Sans lui, la batterie consommerait presque deux fois plus.'
          ]
        },
        {
          enonce: 'Dresse la liste des points du régulateur et classe-les : entrée analogique, entrée tout ou rien, sortie analogique, sortie tout ou rien, comptage. Donne le total de chaque type.',
          documents: [8],
          points: 1,
          correction: [
            '<table><thead><tr><th>Type</th><th>Points</th><th>Total</th></tr></thead><tbody><tr><td>Entrée analogique (AI)</td><td>Températures de reprise et de soufflage, pressions de soufflage et d\'extraction</td><td>4</td></tr><tr><td>Entrée tout ou rien (DI)</td><td>Défauts antigel, ventilation et filtres</td><td>3</td></tr><tr><td>Sortie analogique (AO)</td><td>Vanne à trois voies, vitesse du ventilateur de soufflage, vitesse du ventilateur d\'extraction</td><td>3</td></tr><tr><td>Sortie tout ou rien (DO)</td><td>Volet de contournement, volet d\'air neuf, marche de la ventilation</td><td>3</td></tr><tr><td>Comptage</td><td>Compteur électrique</td><td>1</td></tr></tbody></table>',
            'Le régulateur doit gérer 14 points au total.'
          ]
        }
      ]
    },
    {
      titre: 'Production photovoltaïque',
      intro: 'Toute l\'électricité produite en toiture est vendue.',
      questions: [
        {
          enonce: 'Donne le nom et la valeur des repères A à E de la courbe. Vérifie la puissance au point E.',
          documents: [9],
          points: 0.5,
          correction: [
            '<table><thead><tr><th>Repère</th><th>Grandeur</th><th>Valeur</th></tr></thead><tbody><tr><td>A</td><td>Courant de court-circuit</td><td>8,76 A</td></tr><tr><td>B</td><td>Courant à puissance maximale</td><td>8,45 A</td></tr><tr><td>C</td><td>Tension à puissance maximale</td><td>31,7 V</td></tr><tr><td>D</td><td>Tension à vide</td><td>38,3 V</td></tr><tr><td>E</td><td>Point de puissance maximale</td><td>270 W</td></tr></tbody></table>',
            'Vérification :$$\\begin{aligned} P &= U \\times I = 31{,}7 \\times 8{,}45 \\\\[8pt] P &\\approx 268\\ \\text{W} \\end{aligned}$$',
            'On retrouve bien 270 W, aux arrondis près.'
          ]
        },
        {
          enonce: 'Dans quelles conditions normalisées ces valeurs sont-elles mesurées ? Quel est l\'effet d\'une baisse de l\'éclairement, puis d\'une hausse de la température du module ?',
          documents: [],
          points: 0.5,
          correction: [
            'Conditions normalisées : éclairement de 1 000 W/m², cellules à 25 °C et spectre solaire de référence, noté AM 1,5.',
            'Si l\'éclairement baisse, le courant baisse dans la même proportion. La tension change très peu.',
            'Si la température monte, la tension baisse. Le courant change très peu. La puissance diminue donc quand le module chauffe.'
          ]
        },
        {
          enonce: 'Explique ce que sont une chaîne et un champ. Pour chaque champ, calcule la puissance, la tension et le courant à puissance maximale. Déduis-en la puissance crête installée.',
          documents: [9],
          points: 1.25,
          correction: [
            'Une chaîne est un ensemble de modules en série : les tensions s\'ajoutent. Un champ est un ensemble de chaînes en parallèle : les courants s\'ajoutent.',
            '<table><thead><tr><th>Champ</th><th>Puissance</th><th>Tension</th><th>Courant</th></tr></thead><tbody><tr><td>1</td><td>$4 \\times 22 \\times 270 = 23\\,760\\ \\text{W}$</td><td>$22 \\times 31{,}7 = 697{,}4\\ \\text{V}$</td><td>$4 \\times 8{,}45 = 33{,}8\\ \\text{A}$</td></tr><tr><td>2</td><td>$3 \\times 19 \\times 270 = 15\\,390\\ \\text{W}$</td><td>$19 \\times 31{,}7 = 602{,}3\\ \\text{V}$</td><td>$3 \\times 8{,}45 = 25{,}35\\ \\text{A}$</td></tr><tr><td>3</td><td>$15 \\times 270 = 4\\,050\\ \\text{W}$</td><td>$15 \\times 31{,}7 = 475{,}5\\ \\text{V}$</td><td>$8{,}45\\ \\text{A}$</td></tr></tbody></table>',
            'Puissance crête installée :$$\\begin{aligned} P_c &= 23\\,760 + 15\\,390 + 4\\,050 \\\\[8pt] P_c &= 43\\,200\\ \\text{W} = 43{,}2\\ \\text{kW} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Quel est le rôle de l\'onduleur dans cette installation ? Vérifie que la tension à vide de la plus longue chaîne est acceptable pour lui, à 25 °C.',
          documents: [9],
          points: 0.5,
          correction: [
            'L\'onduleur transforme le courant continu des modules en courant alternatif de même tension et de même fréquence que le réseau. Il se coupe si le réseau est absent.',
            'Tension à vide de la chaîne de 22 modules :$$\\begin{aligned} U_0 &= 22 \\times 38{,}3 = 842{,}6\\ \\text{V} \\end{aligned}$$',
            '842,6 V est inférieur à 1 000 V : la chaîne convient. La tension augmente par grand froid, il reste ici une marge de 157 V.'
          ]
        },
        {
          enonce: 'Calcule le rayonnement utile reçu par les modules, l\'énergie en sortie des modules après pertes, puis l\'énergie livrée au réseau en une année.',
          documents: [10],
          points: 1,
          correction: [
            'Rayonnement utile :$$\\begin{aligned} & 1\\,365{,}5 - 56{,}7 - 23{,}3 \\\\[8pt] & \\quad - 47{,}8 - 27{,}3 = 1\\,210{,}4\\ \\text{kWh/m}^2 \\end{aligned}$$',
            'Énergie en sortie des modules :$$\\begin{aligned} & 52\\,278{,}3 - 273{,}7 - 2\\,193{,}4 \\\\[8pt] & \\quad - 1\\,045{,}8 = 48\\,765{,}4\\ \\text{kWh} \\end{aligned}$$',
            'Énergie livrée au réseau :$$\\begin{aligned} & 48\\,765{,}4 - 521{,}9 - 483{,}0 \\\\[8pt] & \\quad - 1\\,013{,}7 = 46\\,746{,}8\\ \\text{kWh} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'L\'installation livre 46 747 kWh par an. Calcule le revenu annuel net, le prix hors taxes après remise, puis le temps de retour. Conclus en le comparant à la durée du contrat.',
          documents: [10],
          points: 1.25,
          correction: [
            'Vente de l\'électricité :$$\\begin{aligned} V &= 46\\,747 \\times 0{,}1727 \\approx 8\\,073\\ \\text{€} \\end{aligned}$$',
            'Revenu net :$$\\begin{aligned} G &= 8\\,073 - 168 = 7\\,905\\ \\text{€} \\end{aligned}$$',
            'Prix après remise :$$\\begin{aligned} I &= 99\\,000 \\times 0{,}95 = 94\\,050\\ \\text{€} \\end{aligned}$$',
            'Temps de retour :$$\\begin{aligned} t &= \\dfrac{I}{G} = \\dfrac{94\\,050}{7\\,905} \\\\[8pt] t &\\approx 11{,}9\\ \\text{ans} \\end{aligned}$$',
            'Le contrat dure 20 ans : il reste environ 8 ans de bénéfices. Il faut toutefois prévoir le remplacement possible d\'un onduleur.'
          ]
        },
        {
          enonce: 'L\'installation produit 46 700 kWh par an. Calcule la baisse de consommation d\'énergie primaire par m², puis la nouvelle consommation du bâtiment. Quel niveau de performance atteint-il ?',
          documents: [0, 10],
          points: 0.75,
          correction: [
            'Énergie primaire correspondante :$$\\begin{aligned} E_p &= 46\\,700 \\times 2{,}58 = 120\\,486\\ \\text{kWh} \\end{aligned}$$',
            'Baisse par m² :$$\\begin{aligned} \\dfrac{120\\,486}{1\\,871} &\\approx 64{,}4\\ \\text{kWh/m}^2 \\end{aligned}$$',
            'Nouvelle consommation :$$\\begin{aligned} 112{,}34 - 64{,}4 &\\approx 47{,}9\\ \\text{kWh/m}^2 \\end{aligned}$$',
            'Écart à la référence :$$\\begin{aligned} \\dfrac{214{,}12 - 47{,}9}{214{,}12} &\\approx 0{,}78 = 78\\ \\% \\end{aligned}$$',
            '78 % dépasse 50 % : grâce au photovoltaïque, le bâtiment atteint le niveau 2.'
          ]
        }
      ]
    }
  ]
});
