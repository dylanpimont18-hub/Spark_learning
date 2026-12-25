/* =========================================================
   Spark Learning – data/sujets/gc-sujet-2024.js
   Sujet d'entraînement de génie climatique : Musée des beaux-arts
   ========================================================= */

window.SUJETS.push({
  id: 'gc-sujet-2024',
  subject: 'fed',
  title: 'Musée des beaux-arts',
  resume: 'Rénovation d\'un musée : isolation, sous-station, groupe d\'eau glacée avec récupération de chaleur, centrales de traitement d\'air et gestion technique.',
  source: 'D\'après le sujet de BTS FED, session 2024',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées.',
  presentation: 'Un palais historique abrite un musée des beaux-arts. Sa rénovation doit réunir deux exigences : réduire la consommation d\'énergie d\'un bâtiment en pierre peu isolé, et maintenir dans les salles une température et une humidité stables pour protéger les œuvres.<br/><br/>Le bureau d\'études a retenu quatre solutions : une forte isolation par l\'intérieur, des centrales de traitement d\'air (CTA) avec récupération de chaleur, une récupération de chaleur sur le groupe d\'eau glacée pour alimenter les batteries chaudes en été, et des circulateurs à vitesse variable.<br/><br/>Tu travailles pour l\'entreprise de génie climatique. À la fin du chantier, tu vérifies ces choix. Les cinq parties sont indépendantes.',
  documents: [
    {
      titre: 'Document 1. Déperditions et relance',
      html: 'Résultats de la note de calcul, pour 4 758 m² chauffés, avec −11 °C dehors et 19 °C dans les salles.<table><thead><tr><th>Poste</th><th>Puissance (W)</th></tr></thead><tbody><tr><td>Transmission par les parois</td><td>226 343</td></tr><tr><td>Infiltrations</td><td>11 684</td></tr><tr><td>Renouvellement d\'air</td><td>38 613</td></tr><tr><td>Surpuissance de relance</td><td>85 650</td></tr></tbody></table>La relance est calculée pour un bâtiment d\'inertie moyenne, une baisse de 2 °C pendant le ralenti et un temps de relance de 2 h.<br/><br/>Facteur de relance de référence, en W/m², pour une baisse de 2 °C :<table><thead><tr><th>Temps de relance</th><th>Inertie faible</th><th>Inertie moyenne</th><th>Inertie forte</th></tr></thead><tbody><tr><td>1 h</td><td>18</td><td>23</td><td>25</td></tr><tr><td>2 h</td><td>9</td><td>16</td><td>22</td></tr><tr><td>3 h</td><td>6</td><td>13</td><td>18</td></tr><tr><td>4 h</td><td>4</td><td>11</td><td>16</td></tr></tbody></table>'
    },
    {
      titre: 'Document 2. Mur extérieur',
      html: '<table><thead><tr><th>Couche</th><th>Épaisseur (m)</th><th>Résistance thermique (m²·K/W)</th></tr></thead><tbody><tr><td>Plâtre</td><td>0,026</td><td>0,104</td></tr><tr><td>Isolant prévu : laine de roche</td><td>0,150</td><td>3,947</td></tr><tr><td>Isolant posé : laine de verre</td><td>0,140</td><td>4,35 (valeur certifiée)</td></tr><tr><td>Pierre</td><td>0,80</td><td>0,571</td></tr></tbody></table>Résistances superficielles : 0,13 m²·K/W à l\'intérieur et 0,04 m²·K/W à l\'extérieur.<br/><br/>Avec l\'isolant prévu, le bureau d\'études avait obtenu 0,209 W/(m²·K).'
    },
    {
      titre: 'Document 3. Production d\'eau glacée et récupération de chaleur',
      html: `<svg viewBox="0 0 360 306" role="img" aria-labelledby="mu1-t mu1-d"><title id="mu1-t">Production d'eau glacée et récupération de chaleur</title><desc id="mu1-d">Le groupe d'eau glacée en terrasse alimente un ballon B. Du ballon part un réseau vers les batteries froides et vers l'échangeur E, avec un compteur J sur le retour. Un second circuit relie le groupe à l'échangeur F.</desc>
<path class="trait-doux" d="M92 85H140M92 145H140M180 85H280M180 145H320M320 145V34M280 34V190M320 145V190M286 206V224M314 206V224"/>
<path class="trait-doux" d="M65 170V250H150M30 170V285H150M190 250H212M190 285H212"/>
<rect class="point" x="4" y="60" width="88" height="110"/>
<text class="texte" x="48" y="111" font-size="13" text-anchor="middle">Groupe</text>
<text class="texte" x="48" y="128" font-size="13" text-anchor="middle">d'eau glacée</text>
<text class="texte" x="48" y="50" font-size="13" text-anchor="middle">Terrasse</text>
<circle class="point" cx="116" cy="85" r="9"/>
<path class="trait" d="M120.32 77.8L107 85L120.32 92.2"/>
<circle class="point" cx="116" cy="145" r="9"/>
<path class="trait" d="M111.68 137.8L125 145L111.68 152.2"/>
<rect class="point" x="140" y="60" width="40" height="110"/>
<text class="accent" x="160" y="120" font-size="13" text-anchor="middle">B</text>
<circle class="point" cx="212" cy="85" r="9"/>
<text class="accent" x="212" y="69" font-size="13" text-anchor="middle">J</text>
<circle class="point" cx="212" cy="145" r="9"/>
<path class="trait" d="M207.68 137.8L221 145L207.68 152.2"/>
<text class="texte-doux" x="250" y="78" font-size="13" text-anchor="middle">12 °C</text>
<text class="texte-doux" x="250" y="162" font-size="13" text-anchor="middle">7 °C</text>
<circle class="trait-doux" cx="320" cy="145" r="1.5"/>
<circle class="trait-doux" cx="280" cy="85" r="1.5"/>
<path class="trait-doux" d="M316 47L320 40L324 47"/>
<path class="trait-doux" d="M276 53L280 60L284 53"/>
<text class="texte" x="358" y="18" font-size="13" text-anchor="end">Batteries froides des CTA</text>
<rect class="point" x="268" y="190" width="64" height="16"/>
<path class="trait" d="M268 206L332 190"/>
<text class="accent" x="260" y="203" font-size="13" text-anchor="end">E</text>
<text class="texte" x="300" y="240" font-size="13" text-anchor="middle">vers les planchers</text>
<rect class="point" x="150" y="240" width="40" height="55"/>
<path class="trait" d="M150 295L190 240"/>
<text class="accent" x="170" y="234" font-size="13" text-anchor="middle">F</text>
<path class="trait-doux" d="M113 246L120 250L113 254"/>
<path class="trait-doux" d="M117 281L110 285L117 289"/>
<text class="texte" x="218" y="264" font-size="13">vers les batteries</text>
<text class="texte" x="218" y="281" font-size="13">chaudes des CTA</text>
<text class="texte-doux" x="105" y="303" font-size="13" text-anchor="middle">Récupération</text>
</svg>Le circuit primaire d'eau glacée et le circuit de récupération passent en terrasse. Ils contiennent de l'eau glycolée. La récupération de chaleur ne fonctionne qu'en été.`
    },
    {
      titre: 'Document 4. Distribution dans la sous-station',
      html: `<svg viewBox="0 0 360 340" role="img" aria-labelledby="mu2-t mu2-d"><title id="mu2-t">Distribution vers les planchers, les radiateurs et les batteries chaudes</title><desc id="mu2-d">Un collecteur de départ et un collecteur de retour, reliés à une bouteille de découplage, alimentent trois circuits. Les vannes V1 à V8 raccordent les planchers aux collecteurs ou à l'échangeur E, et les batteries chaudes aux collecteurs ou à l'échangeur F.</desc>
<path class="trait-doux" d="M95 24V260M125 24V285M165 24V260M195 24V285M235 24V260M265 24V285"/>
<path class="trait-doux" d="M26 54V185H125M50 54V165H95M308 54V165H235M332 54V185H265"/>
<path class="trait-doux" d="M95 100H125M95 130H125M165 130H195M41 260H80M41 285H110M4 254H25M4 322H25"/>
<text class="texte" x="110" y="16" font-size="13" text-anchor="middle">Planchers</text>
<text class="texte" x="180" y="16" font-size="13" text-anchor="middle">Radiateurs</text>
<text class="texte" x="258" y="16" font-size="13" text-anchor="middle">Batteries CTA</text>
<text class="texte" x="38" y="32" font-size="13" text-anchor="middle">Primaire</text>
<text class="texte" x="38" y="47" font-size="13" text-anchor="middle">eau glacée</text>
<text class="texte" x="358" y="32" font-size="13" text-anchor="end">Circuit</text>
<text class="texte" x="358" y="47" font-size="13" text-anchor="end">récupération</text>
<circle class="point" cx="95" cy="72" r="9"/>
<path class="trait" d="M87.8 76.32L95 63L102.2 76.32"/>
<path class="trait-doux" d="M91 41L95 34L99 41"/>
<circle class="point" cx="165" cy="72" r="9"/>
<path class="trait" d="M157.8 76.32L165 63L172.2 76.32"/>
<path class="trait-doux" d="M161 41L165 34L169 41"/>
<circle class="point" cx="235" cy="72" r="9"/>
<path class="trait" d="M227.8 76.32L235 63L242.2 76.32"/>
<path class="trait-doux" d="M231 41L235 34L239 41"/>
<path class="trait-doux" d="M121 37L125 44L129 37"/>
<path class="trait-doux" d="M191 37L195 44L199 37"/>
<path class="trait-doux" d="M261 37L265 44L269 37"/>
<path class="point" d="M102 94V106L118 94V106Z"/>
<text class="accent" x="110" y="90" font-size="13" text-anchor="middle">K</text>
<path class="point" d="M89 122H101L89 138H101Z"/>
<path class="point" d="M95 130L104 124V136Z"/>
<path class="point" d="M159 122H171L159 138H171Z"/>
<path class="point" d="M165 130L174 124V136Z"/>
<rect class="point" x="16" y="87" width="44" height="16"/>
<path class="trait" d="M16 103L60 87"/>
<text class="accent" x="70" y="100" font-size="13" text-anchor="middle">E</text>
<rect class="point" x="298" y="87" width="46" height="16"/>
<path class="trait" d="M298 103L344 87"/>
<text class="accent" x="292" y="100" font-size="13" text-anchor="end">F</text>
<path class="point" d="M20 132H32L20 148H32Z"/>
<path class="point" d="M44 132H56L44 148H56Z"/>
<path class="point" d="M302 132H314L302 148H314Z"/>
<path class="point" d="M326 132H338L326 148H338Z"/>
<path class="point" d="M89 212H101L89 228H101Z"/>
<path class="point" d="M119 212H131L119 228H131Z"/>
<path class="point" d="M229 212H241L229 228H241Z"/>
<path class="point" d="M259 212H271L259 228H271Z"/>
<text class="texte" x="17" y="144" font-size="13" text-anchor="end">V3</text>
<text class="texte" x="59" y="144" font-size="13">V4</text>
<text class="texte" x="299" y="144" font-size="13" text-anchor="end">V7</text>
<text class="texte" x="341" y="144" font-size="13">V8</text>
<text class="texte" x="86" y="224" font-size="13" text-anchor="end">V1</text>
<text class="texte" x="134" y="224" font-size="13">V2</text>
<text class="texte" x="226" y="224" font-size="13" text-anchor="end">V5</text>
<text class="texte" x="274" y="224" font-size="13">V6</text>
<circle class="trait-doux" cx="95" cy="165" r="1.5"/>
<circle class="trait-doux" cx="125" cy="185" r="1.5"/>
<circle class="trait-doux" cx="235" cy="165" r="1.5"/>
<circle class="trait-doux" cx="265" cy="185" r="1.5"/>
<circle class="trait-doux" cx="95" cy="100" r="1.5"/>
<circle class="trait-doux" cx="125" cy="100" r="1.5"/>
<circle class="trait-doux" cx="125" cy="130" r="1.5"/>
<circle class="trait-doux" cx="195" cy="130" r="1.5"/>
<rect class="point" x="80" y="255" width="170" height="10"/>
<rect class="point" x="110" y="280" width="170" height="10"/>
<rect class="point" x="25" y="246" width="16" height="84"/>
<path class="trait-doux" d="M13 250L20 254L13 258"/>
<path class="trait-doux" d="M15 318L8 322L15 326"/>
<text class="texte" x="258" y="264" font-size="13">Départ</text>
<text class="texte" x="288" y="289" font-size="13">Retour</text>
<text class="texte" x="52" y="312" font-size="13">Bouteille de découplage</text>
<text class="texte" x="52" y="330" font-size="13">Chaufferie : 15,6 m³/h ; 80 / 60 °C</text>
</svg>Les vannes V1 à V8 sont des vannes à deux voies, ouvertes ou fermées. Elles basculent l'installation du mode été au mode hiver. En été, la chaufferie est à l'arrêt.`
    },
    {
      titre: 'Document 5. Régimes des circuits',
      html: '<table><thead><tr><th>Circuit</th><th>Puissance</th><th>Régime</th><th>Débit</th><th>Fluide</th></tr></thead><tbody><tr><td>Primaire eau glacée</td><td>330 kW</td><td>7 / 12 °C</td><td>61 m³/h</td><td>Eau glycolée</td></tr><tr><td>Récupération de chaleur (été)</td><td>à déterminer</td><td>55 / 45 °C</td><td>12,5 m³/h</td><td>Eau glycolée</td></tr><tr><td>Chaufferie</td><td>à vérifier</td><td>80 / 60 °C</td><td>15,6 m³/h</td><td>Eau</td></tr><tr><td>Radiateurs</td><td>34 kW</td><td>60 / 40 °C</td><td>1,46 m³/h</td><td>Eau</td></tr><tr><td>Batteries chaudes, été</td><td>135 kW</td><td>50 / 40 °C</td><td>11,6 m³/h</td><td>Eau</td></tr><tr><td>Batteries chaudes, hiver</td><td>300 kW</td><td>80 / 60 °C</td><td>12,9 m³/h</td><td>Eau</td></tr><tr><td>Planchers, été</td><td>10 kW</td><td>16 / 21 °C</td><td>1,7 m³/h</td><td>Eau</td></tr><tr><td>Planchers, hiver</td><td>28 kW</td><td>45 / 35 °C</td><td>2,4 m³/h</td><td>Eau</td></tr></tbody></table>Eau : $c = 4{,}186\\ \\text{kJ/(kg·K)}$ et $\\rho = 1\\,000\\ \\text{kg/m}^3$.<br/>Eau glycolée : $c = 3{,}90\\ \\text{kJ/(kg·K)}$ et $\\rho = 1\\,030\\ \\text{kg/m}^3$.'
    },
    {
      titre: 'Document 6. Circulateur des planchers',
      html: `<svg viewBox="0 0 360 368" role="img" aria-labelledby="mu3-t mu3-d"><title id="mu3-t">Caractéristiques du circulateur en pression variable</title><desc id="mu3-d">Graphe du haut : la hauteur manométrique augmente en ligne droite avec le débit, de 2,5 m à débit nul jusqu'à 3,8 m à 2,4 m³/h au point PF1. Graphe du bas : la puissance absorbée augmente avec le débit, de 13 W à débit nul à 50 W à 2,4 m³/h.</desc>
<path class="pointille" d="M105 170V20M105 330V220"/>
<path class="pointille" d="M165 170V20M165 330V220"/>
<path class="pointille" d="M225 170V20M225 330V220"/>
<path class="pointille" d="M285 170V20M285 330V220"/>
<path class="pointille" d="M45 145H340"/>
<path class="pointille" d="M45 120H340"/>
<path class="pointille" d="M45 95H340"/>
<path class="pointille" d="M45 70H340"/>
<path class="pointille" d="M45 45H340"/>
<path class="pointille" d="M45 302.5H340"/>
<path class="pointille" d="M45 275H340"/>
<path class="pointille" d="M45 247.5H340"/>
<path class="pointille" d="M45 220H340"/>
<path class="axe" d="M45 14V170H348M45 214V330H348"/>
<path class="trait" d="M45 107.5L321 45.208333333333314"/>
<path class="trait" d="M45 315.7Q153 306.625 261 233.2"/>
<circle class="point" cx="189" cy="75" r="4.5"/>
<circle class="point" cx="189" cy="275" r="4.5"/>
<text class="accent" x="183" y="65" font-size="13" text-anchor="middle">PF1</text>
<text class="accent" x="201" y="292" font-size="13">PF1</text>
<text class="texte" x="38" y="174" font-size="13" text-anchor="end">0</text>
<text class="texte" x="38" y="149" font-size="13" text-anchor="end">1</text>
<text class="texte" x="38" y="124" font-size="13" text-anchor="end">2</text>
<text class="texte" x="38" y="99" font-size="13" text-anchor="end">3</text>
<text class="texte" x="38" y="74" font-size="13" text-anchor="end">4</text>
<text class="texte" x="38" y="49" font-size="13" text-anchor="end">5</text>
<text class="texte" x="38" y="334" font-size="13" text-anchor="end">0</text>
<text class="texte" x="38" y="306.5" font-size="13" text-anchor="end">25</text>
<text class="texte" x="38" y="279" font-size="13" text-anchor="end">50</text>
<text class="texte" x="38" y="251.5" font-size="13" text-anchor="end">75</text>
<text class="texte" x="38" y="224" font-size="13" text-anchor="end">100</text>
<text class="texte" x="45" y="186" font-size="13" text-anchor="middle">0</text>
<text class="texte" x="45" y="346" font-size="13" text-anchor="middle">0</text>
<text class="texte" x="105" y="186" font-size="13" text-anchor="middle">1</text>
<text class="texte" x="105" y="346" font-size="13" text-anchor="middle">1</text>
<text class="texte" x="165" y="186" font-size="13" text-anchor="middle">2</text>
<text class="texte" x="165" y="346" font-size="13" text-anchor="middle">2</text>
<text class="texte" x="225" y="186" font-size="13" text-anchor="middle">3</text>
<text class="texte" x="225" y="346" font-size="13" text-anchor="middle">3</text>
<text class="texte" x="285" y="186" font-size="13" text-anchor="middle">4</text>
<text class="texte" x="285" y="346" font-size="13" text-anchor="middle">4</text>
<text class="texte-doux" x="52" y="16" font-size="13">Hm (m)</text>
<text class="texte-doux" x="52" y="212" font-size="13">Puissance absorbée (W)</text>
<text class="texte" x="350" y="186" font-size="13" text-anchor="end">Q (m³/h)</text>
<text class="texte" x="350" y="346" font-size="13" text-anchor="end">Q (m³/h)</text>
</svg>Le circulateur fonctionne en pression variable : sa hauteur manométrique suit la droite tracée quand le débit change. Le point PF1 est le régime nominal.<table><thead><tr><th>Grandeur</th><th>PF1 (2,4 m³/h)</th></tr></thead><tbody><tr><td>Hauteur manométrique</td><td>3,80 m</td></tr><tr><td>Puissance absorbée</td><td>50 W</td></tr><tr><td>Puissance utile</td><td>24,8 W</td></tr><tr><td>Rendement</td><td>49,7 %</td></tr><tr><td>Énergie pour 230 jours</td><td>276 kWh</td></tr></tbody></table>`
    },
    {
      titre: 'Document 7. Circuit frigorifique simplifié',
      html: `<svg viewBox="0 0 360 250" role="img" aria-labelledby="mu4-t mu4-d"><title id="mu4-t">Circuit frigorifique simplifié avec désurchauffeur</title><desc id="mu4-d">Boucle fermée dans l'ordre : évaporateur 1, compresseur 2, désurchauffeur 3, condenseur à air 4, détendeur 5. Un circuit a passe dans l'évaporateur, un circuit b dans le désurchauffeur, le circuit c est la boucle elle-même.</desc>
<path class="trait-doux" d="M220 190H280V50H230M130 50H60V190H110"/>
<path class="trait-doux" d="M145 202V232M185 202V232"/>
<path class="trait-doux" d="M296 88H330M296 104H330"/>
<rect class="point" x="130" y="36" width="100" height="28"/>
<path class="trait" d="M140 50L150 42L160 58L170 42L180 58L190 42L200 58L210 42L220 50"/>
<text class="accent" x="180" y="82" font-size="13" text-anchor="middle">4</text>
<text class="texte" x="180" y="24" font-size="13" text-anchor="middle">Air extérieur</text>
<rect class="point" x="110" y="178" width="110" height="24"/>
<path class="trait" d="M120 190L130 183L140 197L150 183L160 197L170 183L180 197L190 183L200 197L210 190"/>
<text class="accent" x="165" y="170" font-size="13" text-anchor="middle">1</text>
<circle class="point" cx="280" cy="145" r="13"/>
<path class="trait" d="M269.6 151.24L280 132L290.4 151.24"/>
<text class="accent" x="260" y="150" font-size="13" text-anchor="end">2</text>
<rect class="point" x="264" y="80" width="32" height="32"/>
<path class="trait" d="M264 112L296 80"/>
<text class="accent" x="256" y="101" font-size="13" text-anchor="end">3</text>
<path class="point" d="M52 108H68L52 128H68Z"/>
<text class="accent" x="44" y="122" font-size="13" text-anchor="end">5</text>
<path class="trait-doux" d="M245 186L252 190L245 194"/>
<path class="trait-doux" d="M97 46L90 50L97 54"/>
<path class="trait-doux" d="M56 155L60 162L64 155"/>
<path class="trait-doux" d="M141 221L145 228L149 221"/>
<path class="trait-doux" d="M181 215L185 208L189 215"/>
<path class="trait-doux" d="M319 84L326 88L319 92"/>
<path class="trait-doux" d="M311 100L304 104L311 108"/>
<text class="texte" x="165" y="247" font-size="13" text-anchor="middle">Circuit a</text>
<text class="texte" x="354" y="76" font-size="13" text-anchor="end">Circuit b</text>
<text class="texte" x="66" y="90" font-size="13">Circuit c</text>
</svg>Le désurchauffeur 3 est un échangeur à plaques. Le groupe réel compte deux circuits de ce type.`
    },
    {
      titre: 'Document 8. Choix du groupe et coûts',
      html: '<table><thead><tr><th>Critère</th><th>Groupe prévu</th><th>Groupe installé</th></tr></thead><tbody><tr><td>Puissance frigorifique</td><td>331 kW</td><td>331 kW</td></tr><tr><td>Efficacité saisonnière (ESEER)</td><td>4,28</td><td>4,40</td></tr><tr><td>Fluide frigorigène</td><td>R410A</td><td>R410A</td></tr><tr><td>Charge de fluide, en tonnes équivalent CO₂</td><td>135,7</td><td>74,4</td></tr><tr><td>Prix hors taxes du groupe</td><td>96 400 €</td><td>99 000 €</td></tr><tr><td>Option récupération de chaleur</td><td>11 300 €</td><td>10 500 €</td></tr></tbody></table>Installation complète de chauffage, ventilation et climatisation : 1 300 000 € hors taxes.<br/>Réseau hydraulique de récupération de chaleur : 86 500 € hors taxes, en plus de l\'option.<br/><br/>La récupération fonctionne 90 jours par an, 18 h par jour, avec une puissance moyenne de 75 kW. Sans elle, une chaufferie au gaz de rendement global 85 % produirait cette chaleur. Le gaz coûte 0,054 € hors taxes par kWh.'
    },
    {
      titre: 'Document 9. Centrales de traitement d\'air',
      html: `<svg viewBox="0 0 360 214" role="img" aria-labelledby="mu5-t mu5-d"><title id="mu5-t">Réseau d'air des centrales 07, 08 et 09</title><desc id="mu5-d">La centrale 09 prend l'air neuf dehors et l'envoie vers les centrales 07 et 08. Les gaines de reprise des salles reviennent vers la centrale 09. Un bipasse relie la reprise à l'entrée de chaque centrale terminale.</desc>
<path class="trait-doux" d="M345 57H10M10 93H345M160 57V155M345 155H160M145 93V190H345M180 57V93M180 155V190"/>
<rect class="point" x="66" y="40" width="58" height="70"/>
<path class="trait" d="M66 75H124"/>
<text class="texte" x="95" y="30" font-size="13" text-anchor="middle">CTA 09</text>
<text class="texte" x="95" y="128" font-size="13" text-anchor="middle">1 850 m³/h</text>
<rect class="point" x="205" y="78" width="60" height="30"/>
<text class="texte" x="235" y="72" font-size="13" text-anchor="middle">CTA 07</text>
<rect class="point" x="205" y="175" width="60" height="30"/>
<text class="texte" x="235" y="169" font-size="13" text-anchor="middle">CTA 08</text>
<path class="trait-doux" d="M21 53L14 57L21 61"/>
<path class="trait-doux" d="M43 89L50 93L43 97"/>
<path class="trait-doux" d="M341 89L348 93L341 97"/>
<path class="trait-doux" d="M327 53L320 57L327 61"/>
<path class="trait-doux" d="M341 186L348 190L341 194"/>
<path class="trait-doux" d="M327 151L320 155L327 159"/>
<path class="trait-doux" d="M176 73L180 80L184 73"/>
<path class="trait-doux" d="M176 171L180 178L184 171"/>
<circle class="trait-doux" cx="160" cy="57" r="1.5"/>
<circle class="trait-doux" cx="145" cy="93" r="1.5"/>
<circle class="trait-doux" cx="180" cy="57" r="1.5"/>
<circle class="trait-doux" cx="180" cy="93" r="1.5"/>
<circle class="trait-doux" cx="180" cy="155" r="1.5"/>
<circle class="trait-doux" cx="180" cy="190" r="1.5"/>
<text class="texte" x="4" y="49" font-size="13">Rejet</text>
<text class="texte" x="4" y="112" font-size="13">Air neuf</text>
<text class="texte" x="278" y="50" font-size="13">Reprise</text>
<text class="texte" x="278" y="110" font-size="13">Soufflage</text>
<text class="texte" x="278" y="86" font-size="13">6 200 m³/h</text>
<text class="texte" x="278" y="148" font-size="13">Reprise</text>
<text class="texte" x="278" y="207" font-size="13">Soufflage</text>
<text class="texte" x="272" y="183" font-size="13">10 600 m³/h</text>
<text class="accent" x="190" y="48" font-size="13" text-anchor="middle">Bipasse</text>
</svg>Le bipasse relie la gaine de reprise à l'entrée de chaque centrale terminale.<table><thead><tr><th>Donnée</th><th>CTA 07</th><th>CTA 08</th></tr></thead><tbody><tr><td>Occupants des salles</td><td>37</td><td>65</td></tr><tr><td>Air neuf nécessaire</td><td>666 m³/h</td><td>1 170 m³/h</td></tr><tr><td>Débit soufflé</td><td>6 200 m³/h</td><td>10 600 m³/h</td></tr></tbody></table>Le cahier des charges impose au moins 18 m³/h d'air neuf par occupant.`
    },
    {
      titre: 'Document 10. Commande de la CTA 07',
      html: `<svg viewBox="0 0 360 336" role="img" aria-labelledby="mu6-t mu6-d"><title id="mu6-t">Schéma de commande simplifié de la CTA 07</title><desc id="mu6-d">Première branche : S1, DO1, KDI, KCF, KDF et KDM en série alimentent la bobine KCV. Deuxième branche : FVS, FVN et un contact KCV en série alimentent la bobine KVO. Troisième branche : un contact KVO relie le 24 V à l'entrée D1 du variateur.</desc>
<path class="trait-doux" d="M20 24H200M20 316H200"/>
<text class="texte" x="20" y="16" font-size="13">Phase</text>
<text class="texte" x="20" y="332" font-size="13">Neutre</text>
<path class="trait" d="M50 24V32M40 33L50 52V64"/>
<text class="texte" x="59" y="49" font-size="13">S1</text>
<path class="trait" d="M50 64V72M40 73L50 92V104"/>
<text class="texte" x="59" y="89" font-size="13">DO1</text>
<path class="trait" d="M50 104V112M40 113L50 132V144"/>
<text class="texte" x="59" y="129" font-size="13">KDI</text>
<path class="trait" d="M50 144V152M40 153L50 172V184"/>
<text class="texte" x="59" y="169" font-size="13">KCF</text>
<path class="trait" d="M50 184V192M40 193L50 212V224"/>
<text class="texte" x="59" y="209" font-size="13">KDF</text>
<path class="trait" d="M50 224V232M40 233L50 252V264"/>
<text class="texte" x="59" y="249" font-size="13">KDM</text>
<path class="trait-doux" d="M50 268V316"/>
<rect class="point" x="26" y="280" width="48" height="22"/>
<text class="texte" x="50" y="296" font-size="13" text-anchor="middle">KCV</text>
<path class="trait" d="M170 24V32M160 33L170 52V64"/>
<text class="texte" x="179" y="49" font-size="13">FVS</text>
<path class="trait" d="M170 64V72M160 73L170 92V104"/>
<text class="texte" x="179" y="89" font-size="13">FVN</text>
<path class="trait" d="M170 104V112M160 113L170 132V144"/>
<text class="texte" x="179" y="129" font-size="13">KCV</text>
<path class="trait-doux" d="M170 144V268"/>
<path class="trait-doux" d="M170 268V316"/>
<rect class="point" x="146" y="280" width="48" height="22"/>
<text class="texte" x="170" y="296" font-size="13" text-anchor="middle">KVO</text>
<text class="texte" x="290" y="16" font-size="13" text-anchor="middle">24 V</text>
<path class="trait" d="M290 24V32M280 33L290 52V64"/>
<text class="texte" x="299" y="49" font-size="13">KVO</text>
<path class="trait-doux" d="M290 64V96"/>
<path class="trait-doux" d="M286 89L290 96L294 89"/>
<rect class="point" x="240" y="98" width="100" height="40"/>
<text class="texte" x="290" y="115" font-size="13" text-anchor="middle">Entrée D1</text>
<text class="texte" x="290" y="131" font-size="13" text-anchor="middle">du variateur</text>
</svg><table><thead><tr><th>Repère</th><th>Contact fermé quand…</th></tr></thead><tbody><tr><td>S1</td><td>l'interrupteur manuel est sur marche</td></tr><tr><td>DO1</td><td>l'automate demande la ventilation</td></tr><tr><td>KDI</td><td>aucun incendie n'est détecté</td></tr><tr><td>KCF</td><td>les clapets coupe-feu sont ouverts</td></tr><tr><td>KDF</td><td>aucune fumée n'est détectée dans la gaine</td></tr><tr><td>KDM</td><td>le moteur du ventilateur n'est pas en défaut</td></tr><tr><td>FVS</td><td>le volet de soufflage est ouvert</td></tr><tr><td>FVN</td><td>le volet d'air neuf est ouvert</td></tr><tr><td>KCV, KVO</td><td>la bobine de même nom est alimentée</td></tr></tbody></table>`
    }
  ],
  parties: [
    {
      titre: 'Isolation et puissance de chauffage',
      intro: 'Le bureau d\'études a isolé les murs par l\'intérieur. L\'entreprise a posé un autre isolant que celui prévu.',
      questions: [
        {
          enonce: 'Calcule les déperditions totales du musée, puis la puissance à installer pour le chauffage. Explique la différence entre ces deux valeurs. Vérifie enfin que la chaufferie peut fournir cette puissance, à partir de son débit et de son régime de températures.',
          documents: [0, 4],
          points: 1,
          correction: [
            'Déperditions totales :$$\\begin{aligned} \\Phi &= 226\\,343 + 11\\,684 + 38\\,613 \\\\[8pt] \\Phi &= 276\\,640\\ \\text{W} \\end{aligned}$$',
            'Puissance à installer :$$\\begin{aligned} \\Phi_{\\text{inst}} &= 276\\,640 + 85\\,650 \\\\[8pt] \\Phi_{\\text{inst}} &= 362\\,290\\ \\text{W} \\approx 362\\ \\text{kW} \\end{aligned}$$',
            'La différence est la surpuissance de relance. Elle permet de remonter la température des salles après un ralenti. Elle dépend de la baisse de température, du temps de relance et de l\'inertie du bâtiment.',
            'Puissance fournie par la chaufferie :$$\\begin{aligned} q_m &= \\dfrac{15{,}6 \\times 1\\,000}{3\\,600} = 4{,}33\\ \\text{kg/s} \\\\[8pt] P &= q_m \\times c \\times \\Delta\\theta \\\\[8pt] P &= 4{,}333 \\times 4{,}186 \\times (80 - 60) \\\\[8pt] P &\\approx 363\\ \\text{kW} \\end{aligned}$$',
            'La chaufferie fournit 363 kW pour 362 kW demandés : la puissance est correcte.'
          ]
        },
        {
          enonce: 'Calcule la surpuissance de relance par mètre carré. Compare-la à la valeur de référence du document 1 et conclus.',
          documents: [0],
          points: 0.5,
          correction: [
            '$$\\begin{aligned} f &= \\dfrac{\\Phi_{\\text{relance}}}{S} \\\\[8pt] f &= \\dfrac{85\\,650}{4\\,758} \\\\[8pt] f &\\approx 18\\ \\text{W/m}^2 \\end{aligned}$$',
            'Pour une inertie moyenne, une baisse de 2 °C et 2 h de relance, la valeur de référence est 16 W/m².',
            'La valeur retenue est un peu supérieure à la référence. La relance est donc assurée, avec une petite marge.'
          ]
        },
        {
          enonce: 'Calcule le coefficient de transmission thermique $U$ du mur avec l\'isolant réellement posé. Compare-le à la valeur du bureau d\'études.',
          documents: [1],
          points: 1,
          correction: [
            'Résistance totale du mur :$$\\begin{aligned} R &= R_{\\text{si}} + \\sum R_i + R_{\\text{se}} \\\\[8pt] R &= 0{,}13 + 0{,}104 + 4{,}35 \\\\[8pt] &\\quad + 0{,}571 + 0{,}04 \\\\[8pt] R &= 5{,}195\\ \\text{m}^2\\text{·K/W} \\end{aligned}$$',
            'Coefficient de transmission :$$\\begin{aligned} U &= \\dfrac{1}{R} \\\\[8pt] U &= \\dfrac{1}{5{,}195} \\\\[8pt] U &\\approx 0{,}192\\ \\text{W/(m}^2\\text{·K)} \\end{aligned}$$',
            '0,192 est inférieur à 0,209 : le mur réalisé isole mieux que le mur prévu, avec un isolant plus mince.'
          ]
        },
        {
          enonce: 'Le texte réglementaire applicable à ce projet limite à 0,45 W/(m²·K) le coefficient $U$ des murs isolés donnant sur l\'extérieur. Le mur réalisé est-il conforme ?',
          documents: [1],
          points: 0.5,
          correction: [
            'Le mur a un coefficient de 0,192 W/(m²·K), inférieur à la limite de 0,45 W/(m²·K).',
            'Le mur est conforme. Son coefficient est même inférieur à la moitié de la limite.'
          ]
        }
      ]
    },
    {
      titre: 'Sous-station de distribution',
      intro: 'La sous-station distribue en même temps de l\'eau chaude et de l\'eau glacée dans le musée.',
      questions: [
        {
          enonce: 'En hiver, indique si chacun de ces circuits est parcouru par de l\'eau chaude ou par de l\'eau glacée : planchers, radiateurs, batteries chaudes des CTA, batteries froides des CTA.',
          documents: [2, 3, 4],
          points: 0.5,
          correction: [
            '<table><thead><tr><th>Circuit</th><th>Fluide en hiver</th></tr></thead><tbody><tr><td>Planchers</td><td>Eau chaude (45 / 35 °C)</td></tr><tr><td>Radiateurs</td><td>Eau chaude (60 / 40 °C)</td></tr><tr><td>Batteries chaudes des CTA</td><td>Eau chaude (80 / 60 °C)</td></tr><tr><td>Batteries froides des CTA</td><td>Eau glacée</td></tr></tbody></table>',
            'Le groupe d\'eau glacée fonctionne toute l\'année : les batteries froides servent aussi à déshumidifier l\'air des salles.'
          ]
        },
        {
          enonce: 'Cite les deux circuits qui contiennent un antigel et justifie sa présence.',
          documents: [2, 4],
          points: 0.5,
          correction: [
            'Les deux circuits sont le primaire d\'eau glacée et le circuit de récupération de chaleur.',
            'Une partie de leurs tuyauteries passe en terrasse, à l\'extérieur. Sans antigel, l\'eau pourrait geler en hiver et casser les tubes ou les échangeurs.'
          ]
        },
        {
          enonce: 'Donne la position, ouverte ou fermée, de chacune des vannes V1 à V8 en hiver. Justifie.',
          documents: [3],
          points: 0.75,
          correction: [
            '<table><thead><tr><th>Vannes</th><th>Position en hiver</th><th>Effet</th></tr></thead><tbody><tr><td>V1 et V2</td><td>Ouvertes</td><td>Les planchers sont reliés aux collecteurs d\'eau chaude</td></tr><tr><td>V3 et V4</td><td>Fermées</td><td>L\'échangeur E, côté eau glacée, est isolé</td></tr><tr><td>V5 et V6</td><td>Ouvertes</td><td>Les batteries chaudes sont reliées aux collecteurs</td></tr><tr><td>V7 et V8</td><td>Fermées</td><td>L\'échangeur F, côté récupération, est isolé</td></tr></tbody></table>',
            'En été, les huit positions s\'inversent.'
          ]
        },
        {
          enonce: 'Donne le nom et la fonction des composants repérés B, E, F, J et K.',
          documents: [2, 3],
          points: 1,
          correction: [
            '<table><thead><tr><th>Repère</th><th>Nom</th><th>Fonction</th></tr></thead><tbody><tr><td>B</td><td>Ballon tampon</td><td>Augmente le volume d\'eau pour éviter les démarrages trop fréquents du groupe</td></tr><tr><td>E</td><td>Échangeur à plaques</td><td>Transmet le froid aux planchers en séparant l\'eau glycolée de l\'eau pure</td></tr><tr><td>F</td><td>Échangeur à plaques</td><td>Transmet la chaleur récupérée aux batteries chaudes en séparant l\'eau glycolée de l\'eau pure</td></tr><tr><td>J</td><td>Compteur d\'énergie thermique</td><td>Mesure le débit et les températures de départ et de retour, puis calcule l\'énergie</td></tr><tr><td>K</td><td>Bipasse du circuit planchers</td><td>Mélange une part fixe de retour au départ : l\'eau passe de 80 à 45 °C et la vanne trois voies règle sur toute sa course</td></tr></tbody></table>'
          ]
        },
        {
          enonce: 'En hiver, le circulateur des planchers fournit 2,4 m³/h. Montre par le calcul que ce débit convient au circuit.',
          documents: [4],
          points: 0.5,
          correction: [
            'Débit massique nécessaire :$$\\begin{aligned} q_m &= \\dfrac{P}{c \\times \\Delta\\theta} \\\\[8pt] q_m &= \\dfrac{28}{4{,}186 \\times (45 - 35)} \\\\[8pt] q_m &\\approx 0{,}669\\ \\text{kg/s} \\end{aligned}$$',
            'Débit volumique :$$\\begin{aligned} q_v &= \\dfrac{q_m}{\\rho} \\times 3\\,600 \\\\[8pt] q_v &= \\dfrac{0{,}669 \\times 3\\,600}{1\\,000} \\\\[8pt] q_v &\\approx 2{,}41\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
            'Le débit de 2,4 m³/h convient au circuit de 28 kW.'
          ]
        },
        {
          enonce: 'Pendant la saison de chauffe, le débit moyen du circulateur est de 1,2 m³/h. Place ce point de fonctionnement, noté PF2, sur les deux graphes. Relève la hauteur manométrique et la puissance absorbée, puis calcule la puissance utile et le rendement. On prendra $\\rho = 1\\,000\\ \\text{kg/m}^3$ et $g = 9{,}81\\ \\text{m/s}^2$.',
          documents: [5],
          points: 1,
          correction: [
            'PF2 se déplace sur la droite de fonctionnement. À 1,2 m³/h, on lit une hauteur d\'environ 3,15 m et une puissance absorbée d\'environ 25 W.',
            'Pression correspondante :$$\\begin{aligned} \\Delta p &= \\rho \\times g \\times H_m \\\\[8pt] \\Delta p &= 1\\,000 \\times 9{,}81 \\times 3{,}15 \\\\[8pt] \\Delta p &\\approx 30\\,900\\ \\text{Pa} \\end{aligned}$$',
            'Puissance utile :$$\\begin{aligned} P_u &= q_v \\times \\Delta p \\\\[8pt] P_u &= \\dfrac{1{,}2}{3\\,600} \\times 30\\,900 \\\\[8pt] P_u &\\approx 10{,}3\\ \\text{W} \\end{aligned}$$',
            'Rendement :$$\\begin{aligned} \\eta &= \\dfrac{P_u}{P_a} = \\dfrac{10{,}3}{25} \\\\[8pt] \\eta &\\approx 0{,}41 = 41\\ \\% \\end{aligned}$$',
            'Une lecture entre 3 et 3,3 m est acceptable : le rendement reste proche de 40 %.'
          ]
        },
        {
          enonce: 'Le circulateur tourne jour et nuit pendant 230 jours au point PF2. Calcule son énergie consommée, puis l\'économie par rapport à un fonctionnement permanent au point PF1, en kWh et en pourcentage.',
          documents: [5],
          points: 0.5,
          correction: [
            'Énergie consommée au point PF2 :$$\\begin{aligned} E &= P_a \\times t \\\\[8pt] E &= 25 \\times 230 \\times 24 \\\\[8pt] E &= 138\\,000\\ \\text{Wh} = 138\\ \\text{kWh} \\end{aligned}$$',
            'Économie :$$\\begin{aligned} \\Delta E &= 276 - 138 = 138\\ \\text{kWh} \\\\[8pt] \\dfrac{\\Delta E}{E_1} &= \\dfrac{138}{276} = 50\\ \\% \\end{aligned}$$',
            'La vitesse variable divise par deux la consommation du circulateur, même si son rendement baisse un peu.'
          ]
        }
      ]
    },
    {
      titre: 'Groupe d\'eau glacée',
      intro: 'L\'entreprise a proposé un autre groupe que celui du cahier des charges, avec la même option de récupération de chaleur.',
      questions: [
        {
          enonce: 'L\'entreprise remet un dossier appelé DOE. Il contient les schémas de principe, les notices de fonctionnement, les prescriptions de maintenance et les garanties. Donne la signification de ce sigle, le moment où le dossier est remis et son destinataire. Cite un document obligatoire qui manque ici.',
          documents: [],
          points: 0.5,
          correction: [
            'DOE signifie « dossier des ouvrages exécutés ».',
            'L\'entreprise le remet à la fin des travaux, au moment de la réception. Son destinataire final est le maître d\'ouvrage, qui s\'en sert pendant toute la vie de l\'installation.',
            'Il manque les plans d\'exécution conformes à la réalisation, aussi appelés plans de récolement. Les fiches techniques des matériels posés sont aussi une bonne réponse.'
          ]
        },
        {
          enonce: 'Identifie le fluide qui circule dans les circuits a, b et c. Donne ensuite le nom et la fonction des composants 1, 2, 4 et 5.',
          documents: [6],
          points: 1,
          correction: [
            'Le circuit a est l\'eau glacée. Le circuit b est l\'eau de récupération de chaleur. Le circuit c est le fluide frigorigène.',
            '<table><thead><tr><th>Repère</th><th>Nom</th><th>Fonction</th></tr></thead><tbody><tr><td>1</td><td>Évaporateur</td><td>Le fluide frigorigène s\'y évapore en prenant la chaleur de l\'eau : l\'eau glacée est produite ici</td></tr><tr><td>2</td><td>Compresseur</td><td>Aspire la vapeur et augmente sa pression et sa température</td></tr><tr><td>4</td><td>Condenseur à air</td><td>Le fluide s\'y condense en cédant sa chaleur à l\'air extérieur</td></tr><tr><td>5</td><td>Détendeur</td><td>Abaisse la pression du fluide et règle le débit qui entre dans l\'évaporateur</td></tr></tbody></table>'
          ]
        },
        {
          enonce: 'Calcule la puissance fournie par le circuit de récupération de chaleur. Suffit-elle aux batteries chaudes des CTA en été ?',
          documents: [4],
          points: 0.75,
          correction: [
            'Débit massique d\'eau glycolée :$$\\begin{aligned} q_m &= \\dfrac{12{,}5 \\times 1\\,030}{3\\,600} \\\\[8pt] q_m &\\approx 3{,}576\\ \\text{kg/s} \\end{aligned}$$',
            'Puissance récupérée :$$\\begin{aligned} P &= q_m \\times c \\times \\Delta\\theta \\\\[8pt] P &= 3{,}576 \\times 3{,}90 \\times (55 - 45) \\\\[8pt] P &\\approx 139{,}5\\ \\text{kW} \\end{aligned}$$',
            'Les batteries chaudes demandent 135 kW en été. La récupération suffit, et la chaufferie peut rester à l\'arrêt.'
          ]
        },
        {
          enonce: 'Cite deux critères qui montrent que le groupe installé est meilleur pour l\'environnement que le groupe prévu.',
          documents: [7],
          points: 0.5,
          correction: [
            'Son efficacité saisonnière est plus élevée (4,40 au lieu de 4,28). Pour le même froid produit, il consomme moins d\'électricité.',
            'Sa charge de fluide représente 74,4 tonnes équivalent CO₂ au lieu de 135,7. En cas de fuite, l\'effet sur le climat est presque deux fois plus faible.'
          ]
        },
        {
          enonce: 'Calcule l\'énergie récupérée en un an, puis l\'économie annuelle sur l\'achat de gaz.',
          documents: [7],
          points: 1,
          correction: [
            'Énergie récupérée :$$\\begin{aligned} E &= P \\times t \\\\[8pt] E &= 75 \\times 90 \\times 18 \\\\[8pt] E &= 121\\,500\\ \\text{kWh} \\end{aligned}$$',
            'Énergie de gaz évitée :$$\\begin{aligned} E_{\\text{gaz}} &= \\dfrac{E}{\\eta} = \\dfrac{121\\,500}{0{,}85} \\\\[8pt] E_{\\text{gaz}} &\\approx 142\\,941\\ \\text{kWh} \\end{aligned}$$',
            'Économie :$$\\begin{aligned} G &= 142\\,941 \\times 0{,}054 \\\\[8pt] G &\\approx 7\\,719\\ \\text{€} \\end{aligned}$$',
            'La récupération évite environ 7 720 € hors taxes de gaz par an.'
          ]
        },
        {
          enonce: 'Calcule le temps de retour de l\'option récupération de chaleur installée, avec son réseau hydraulique. Donne ton avis sur ce choix, au regard du montant total des travaux.',
          documents: [7],
          points: 0.75,
          correction: [
            'Investissement :$$\\begin{aligned} I &= 86\\,500 + 10\\,500 = 97\\,000\\ \\text{€} \\end{aligned}$$',
            'Temps de retour :$$\\begin{aligned} t &= \\dfrac{I}{G} = \\dfrac{97\\,000}{7\\,719} \\\\[8pt] t &\\approx 12{,}6\\ \\text{ans} \\end{aligned}$$',
            'Part dans le montant des travaux :$$\\begin{aligned} \\dfrac{97\\,000}{1\\,300\\,000} &\\approx 0{,}075 = 7{,}5\\ \\% \\end{aligned}$$',
            'L\'investissement est notable, mais il est amorti en 12 à 13 ans. Pour un bâtiment public utilisé pendant des dizaines d\'années, et avec une chaufferie arrêtée l\'été, le choix se défend.'
          ]
        }
      ]
    },
    {
      titre: 'Centrales de traitement d\'air',
      intro: 'La CTA 09 prépare l\'air neuf. Les CTA 07 et 08 soufflent l\'air dans les salles d\'exposition.',
      questions: [
        {
          enonce: 'Explique le rôle de la CTA 09, puis celui des CTA 07 et 08. Compare les débits et justifie la présence du bipasse à l\'entrée de la CTA 07.',
          documents: [8],
          points: 0.5,
          correction: [
            'La CTA 09 filtre l\'air neuf et le prépare à une température proche de celle des salles, avec récupération de chaleur sur l\'air rejeté.',
            'Les CTA 07 et 08 sont des centrales terminales : elles règlent la température et l\'humidité de l\'air soufflé selon les besoins des salles.',
            'La CTA 07 souffle 6 200 m³/h alors que ses salles demandent seulement 666 m³/h d\'air neuf. Le bipasse recycle donc une grande partie de l\'air repris. Limiter l\'air neuf au débit nécessaire économise de l\'énergie.'
          ]
        },
        {
          enonce: 'Vérifie le débit volumique d\'air neuf de 1 836 m³/h prévu pour la CTA 09. Calcule son débit massique, avec un volume spécifique de 0,84 m³/kg d\'air sec.',
          documents: [8],
          points: 0.5,
          correction: [
            'Débit volumique :$$\\begin{aligned} q_v &= (37 + 65) \\times 18 \\\\[8pt] q_v &= 1\\,836\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
            'Débit massique :$$\\begin{aligned} q_m &= \\dfrac{q_v}{v} = \\dfrac{1\\,836}{0{,}84} \\\\[8pt] q_m &\\approx 2\\,186\\ \\text{kg/h} \\approx 0{,}607\\ \\text{kg/s} \\end{aligned}$$',
            'Le débit prévu correspond aux 102 occupants.'
          ]
        },
        {
          enonce: 'En hiver, l\'air neuf traverse d\'abord une roue de récupération, puis une batterie chaude. On connaît ces trois états :<table><thead><tr><th>Point</th><th>Température</th><th>Humidité relative</th><th>Humidité absolue</th></tr></thead><tbody><tr><td>AN, air neuf</td><td>−11 °C</td><td>95 %</td><td>1,4 g/kg</td></tr><tr><td>R, sortie de la roue</td><td>15,8 °C</td><td>55 %</td><td>6,1 g/kg</td></tr><tr><td>S, sortie de la batterie</td><td>18 °C</td><td>48 %</td><td>6,1 g/kg</td></tr></tbody></table>Calcule l\'enthalpie de chaque point avec $h = 1{,}006\\,\\theta + r\\,(2\\,501 + 1{,}83\\,\\theta)$, où $h$ est en kJ/kg d\'air sec, $\\theta$ en °C et $r$ en kg/kg d\'air sec. Trace ensuite l\'allure des deux évolutions sur un diagramme avec la température en abscisse et l\'humidité absolue en ordonnée.',
          documents: [],
          points: 1.25,
          correction: [
            'Air neuf, avec $r = 0{,}0014\\ \\text{kg/kg}$ :$$\\begin{aligned} h_{\\text{AN}} &= 1{,}006 \\times (-11) \\\\[8pt] &\\quad + 0{,}0014 \\times (2\\,501 - 20{,}1) \\\\[8pt] h_{\\text{AN}} &= -11{,}07 + 3{,}47 \\\\[8pt] h_{\\text{AN}} &\\approx -7{,}6\\ \\text{kJ/kg} \\end{aligned}$$',
            'Sortie de la roue, avec $r = 0{,}0061\\ \\text{kg/kg}$ :$$\\begin{aligned} h_{\\text{R}} &= 1{,}006 \\times 15{,}8 \\\\[8pt] &\\quad + 0{,}0061 \\times (2\\,501 + 28{,}9) \\\\[8pt] h_{\\text{R}} &= 15{,}89 + 15{,}43 \\\\[8pt] h_{\\text{R}} &\\approx 31{,}3\\ \\text{kJ/kg} \\end{aligned}$$',
            'Sortie de la batterie :$$\\begin{aligned} h_{\\text{S}} &= 1{,}006 \\times 18 \\\\[8pt] &\\quad + 0{,}0061 \\times (2\\,501 + 32{,}9) \\\\[8pt] h_{\\text{S}} &= 18{,}11 + 15{,}46 \\\\[8pt] h_{\\text{S}} &\\approx 33{,}6\\ \\text{kJ/kg} \\end{aligned}$$',
            'Attention au signe : à −11 °C et avec très peu d\'eau, l\'enthalpie est négative.',
            `<svg viewBox="0 0 360 234" role="img" aria-labelledby="mu7-t mu7-d"><title id="mu7-t">Évolution de l'air neuf dans la CTA 09 en hiver</title><desc id="mu7-d">De l'air neuf à −11 °C vers la sortie de la roue à 15,8 °C, la température et l'humidité absolue augmentent. De la roue au soufflage à 18 °C, l'évolution est horizontale.</desc>
<path class="axe" d="M40 20V190H345"/>
<path class="pointille" d="M40 170L80 158L120 140L160 114L200 82L240 38"/>
<path class="trait" d="M72 162L286.4 68"/>
<path class="chaud" d="M286.4 68H304"/>
<circle class="point" cx="72" cy="162" r="4"/>
<circle class="point" cx="286.4" cy="68" r="4"/>
<circle class="point" cx="304" cy="68" r="4"/>
<text class="texte" x="74" y="182" font-size="13" text-anchor="middle">AN</text>
<text class="texte" x="282" y="58" font-size="13" text-anchor="end">R</text>
<text class="texte" x="308" y="58" font-size="13">S</text>
<text class="texte" x="196" y="135" font-size="13">Roue</text>
<text class="texte" x="272" y="90" font-size="13">Batterie</text>
<text class="texte-doux" x="250" y="40" font-size="13">100 %</text>
<text class="texte-doux" x="46" y="16" font-size="13">r (g/kg air sec)</text>
<text class="texte-doux" x="345" y="228" font-size="13" text-anchor="end">Température (°C)</text>
<text class="texte" x="74" y="206" font-size="13" text-anchor="middle">−11</text>
<text class="texte" x="282" y="206" font-size="13" text-anchor="middle">15,8</text>
<text class="texte" x="312" y="206" font-size="13" text-anchor="middle">18</text>
</svg>`,
            'Dans la roue, l\'air se réchauffe et s\'humidifie : le point monte vers la droite. Dans la batterie chaude, l\'humidité absolue ne change pas : le segment est horizontal.'
          ]
        },
        {
          enonce: 'Avec un débit de 0,6 kg/s d\'air sec, calcule la puissance cédée à l\'air neuf par la roue, puis celle de la batterie chaude. Conclus sur l\'intérêt de la roue.',
          documents: [],
          points: 0.75,
          correction: [
            'Puissance de la roue :$$\\begin{aligned} P_{\\text{roue}} &= q_m \\times (h_{\\text{R}} - h_{\\text{AN}}) \\\\[8pt] P_{\\text{roue}} &= 0{,}6 \\times (31{,}3 - (-7{,}6)) \\\\[8pt] P_{\\text{roue}} &\\approx 23{,}3\\ \\text{kW} \\end{aligned}$$',
            'Puissance de la batterie chaude :$$\\begin{aligned} P_{\\text{bat}} &= q_m \\times (h_{\\text{S}} - h_{\\text{R}}) \\\\[8pt] P_{\\text{bat}} &= 0{,}6 \\times (33{,}6 - 31{,}3) \\\\[8pt] P_{\\text{bat}} &\\approx 1{,}4\\ \\text{kW} \\end{aligned}$$',
            'La roue apporte environ 94 % de la chaleur nécessaire. La batterie chaude ne fait que l\'appoint.'
          ]
        },
        {
          enonce: 'Justifie le choix d\'un récupérateur rotatif dans ce musée. Donne un intérêt économique, un intérêt technique et une condition à respecter sur l\'air repris.',
          documents: [8],
          points: 0.5,
          correction: [
            'Intérêt économique : la roue transfère la chaleur et une partie de l\'humidité. Elle récupère donc plus d\'énergie qu\'un échangeur à plaques simple et réduit la consommation des humidificateurs.',
            'Intérêt technique : grâce au transfert d\'humidité, le risque de givre en hiver est bien plus faible qu\'avec un échangeur à plaques.',
            'Condition : une petite quantité d\'air repris peut passer dans l\'air neuf. L\'air repris ne doit donc pas être pollué. C\'est le cas ici, car il ne vient pas de sanitaires.'
          ]
        },
        {
          enonce: 'En été, la CTA 07 utilise en même temps sa batterie froide humide et sa batterie chaude. L\'air passe par ces états :<table><thead><tr><th>Point</th><th>Température</th><th>Humidité absolue</th><th>Enthalpie</th></tr></thead><tbody><tr><td>Entrée de la batterie froide</td><td>26,8 °C</td><td>11,19 g/kg</td><td>55,5 kJ/kg</td></tr><tr><td>Sortie de la batterie froide</td><td>18,6 °C</td><td>10,33 g/kg</td><td>44,9 kJ/kg</td></tr><tr><td>Soufflage, sortie de la batterie chaude</td><td>21,1 °C</td><td>10,33 g/kg</td><td>47,5 kJ/kg</td></tr></tbody></table>Les salles sont à 27 °C et 11,15 g/kg. Explique le rôle de chaque batterie. Explique ensuite ce que sont les charges sensibles et les charges latentes d\'une salle. Vérifie enfin que l\'écart entre la température des salles et celle du soufflage ne dépasse pas 12 °C, comme l\'impose le cahier des charges.',
          documents: [],
          points: 1,
          correction: [
            'La batterie froide humide refroidit l\'air et le déshumidifie : l\'humidité absolue passe de 11,19 à 10,33 g/kg.',
            'Pour retirer cette eau, il faut descendre à 18,6 °C. La batterie chaude remonte ensuite l\'air à 21,1 °C, sans changer son humidité absolue, pour souffler à la bonne température. Les deux batteries sont donc nécessaires ensemble.',
            'Les charges sensibles sont les apports de chaleur qui augmentent la température de la salle : soleil, parois, éclairage, occupants. Les charges latentes sont les apports de vapeur d\'eau, ici surtout la respiration et la transpiration des visiteurs.',
            'Écart de soufflage :$$\\begin{aligned} \\Delta\\theta &= 27 - 21{,}1 = 5{,}9\\ \\text{°C} \\end{aligned}$$',
            '5,9 °C est inférieur à 12 °C : le cahier des charges est respecté.'
          ]
        }
      ]
    },
    {
      titre: 'Commande et régulation de la CTA 07',
      intro: 'La gestion technique du bâtiment pilote la CTA 07. Une commande câblée arrête le ventilateur en cas de danger.',
      questions: [
        {
          enonce: 'Le départ électrique du moteur de soufflage est protégé par un disjoncteur magnétothermique. Donne ses deux rôles.',
          documents: [],
          points: 0.5,
          correction: [
            'La partie thermique protège le moteur contre les surcharges, c\'est-à-dire un courant un peu trop fort qui dure.',
            'La partie magnétique coupe très vite le circuit en cas de court-circuit.'
          ]
        },
        {
          enonce: 'Liste les conditions nécessaires pour alimenter la bobine KCV. Ajoute ensuite les conditions supplémentaires pour que l\'entrée D1 du variateur reçoive l\'ordre de marche.',
          documents: [9],
          points: 1,
          correction: [
            'Les six contacts de la première branche sont en série. Ils doivent tous être fermés : S1 sur marche, DO1 demandé par l\'automate, aucun incendie détecté (KDI), clapets coupe-feu ouverts (KCF), aucune fumée détectée (KDF) et moteur sans défaut (KDM).',
            'L\'entrée D1 est alimentée par le contact KVO. La bobine KVO demande trois contacts fermés : KCV, le volet de soufflage ouvert (FVS) et le volet d\'air neuf ouvert (FVN).',
            'Les deux conditions supplémentaires sont donc l\'ouverture du volet de soufflage et celle du volet d\'air neuf. Le ventilateur ne démarre jamais contre un volet fermé.'
          ]
        },
        {
          enonce: 'Un automate échange avec la CTA 07 par quatre types de points : entrée tout ou rien (DI), entrée analogique (AI), sortie tout ou rien (DO) et sortie analogique (AO). Donne le type de chacun de ces points : défaut du moteur de soufflage, filtre encrassé, température de soufflage, humidité de reprise, pression de soufflage, réglage de la vitesse du ventilateur de 0 à 100 %, commande d\'ouverture de la vanne trois voies de la batterie chaude, marche ou arrêt de l\'humidificateur.',
          documents: [],
          points: 0.75,
          correction: [
            '<table><thead><tr><th>Point</th><th>Type</th><th>Raison</th></tr></thead><tbody><tr><td>Défaut du moteur</td><td>DI</td><td>Information à deux états, reçue</td></tr><tr><td>Filtre encrassé</td><td>DI</td><td>Contact du pressostat, reçu</td></tr><tr><td>Température de soufflage</td><td>AI</td><td>Mesure variable, reçue</td></tr><tr><td>Humidité de reprise</td><td>AI</td><td>Mesure variable, reçue</td></tr><tr><td>Pression de soufflage</td><td>AI</td><td>Mesure variable, reçue</td></tr><tr><td>Vitesse du ventilateur</td><td>AO</td><td>Commande variable, envoyée</td></tr><tr><td>Vanne trois voies</td><td>AO</td><td>Commande variable, envoyée</td></tr><tr><td>Marche ou arrêt de l\'humidificateur</td><td>DO</td><td>Commande à deux états, envoyée</td></tr></tbody></table>',
            'Méthode : une information qui arrive à l\'automate est une entrée, un ordre qui en part est une sortie.'
          ]
        },
        {
          enonce: 'Les vannes trois voies des batteries chaude et froide sont réglées selon la température de l\'air repris. La vanne d\'eau chaude est fermée à partir de 19 °C, celle d\'eau glacée reste fermée jusqu\'à 27 °C. Chaque bande proportionnelle vaut 1 °C. Trace l\'ouverture des deux vannes, de 0 à 100 %, en fonction de la température de reprise. Que se passe-t-il à 23 °C ?',
          documents: [],
          points: 1,
          correction: [
            'La consigne correspond à 0 % d\'ouverture. La vanne d\'eau chaude s\'ouvre quand la température descend : elle atteint 100 % à $19 - 1 = 18\\ \\text{°C}$.',
            'La vanne d\'eau glacée s\'ouvre quand la température monte : elle atteint 100 % à $27 + 1 = 28\\ \\text{°C}$.',
            `<svg viewBox="0 0 360 210" role="img" aria-labelledby="mu8-t mu8-d"><title id="mu8-t">Ouverture des deux vannes selon la température de reprise</title><desc id="mu8-d">La vanne d'eau chaude est ouverte à 100 % jusqu'à 18 °C, puis se ferme jusqu'à 0 % à 19 °C. La vanne d'eau glacée reste fermée jusqu'à 27 °C, puis s'ouvre jusqu'à 100 % à 28 °C.</desc>
<path class="axe" d="M45 24V160H345"/>
<path class="pointille" d="M69 60V160M309 60V160"/>
<path class="chaud" d="M45 60H69L93 160"/>
<path class="froid" d="M285 160L309 60H340"/>
<text class="texte" x="69" y="177" font-size="13" text-anchor="middle">18</text>
<text class="texte" x="93" y="177" font-size="13" text-anchor="middle">19</text>
<text class="texte" x="285" y="177" font-size="13" text-anchor="middle">27</text>
<text class="texte" x="309" y="177" font-size="13" text-anchor="middle">28</text>
<text class="texte" x="38" y="64" font-size="13" text-anchor="end">100</text>
<text class="texte" x="38" y="164" font-size="13" text-anchor="end">0</text>
<text class="texte-doux" x="50" y="20" font-size="13">Ouverture (%)</text>
<text class="texte-doux" x="345" y="200" font-size="13" text-anchor="end">Température de reprise (°C)</text>
<text class="texte" x="98" y="98" font-size="13">Eau chaude</text>
<text class="texte" x="278" y="98" font-size="13" text-anchor="end">Eau glacée</text>
</svg>`,
            'À 23 °C, les deux vannes sont fermées. Cette zone neutre, de 19 à 27 °C, évite de chauffer et de refroidir en même temps pour régler la température.'
          ]
        }
      ]
    }
  ]
});
