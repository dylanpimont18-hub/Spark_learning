/* =========================================================
   Spark Learning – data/sujets/gc-sujet-2026.js
   Sujet d'entraînement de génie climatique : Bureaux d'un service des eaux
   ========================================================= */

window.SUJETS.push({
  id: 'gc-sujet-2026',
  subject: 'fed',
  title: 'Bureaux d\'un service des eaux',
  resume: 'Rénovation passive d\'un immeuble de bureaux : isolation biosourcée, réseau de chaleur, ventilation double flux, photovoltaïque et rafraîchissement nocturne.',
  source: 'D\'après le sujet de BTS FED, session 2026',
  mention: 'Pas de corrigé officiel. Correction proposée par ton enseignant.',
  presentation: 'Une métropole rénove le bâtiment de son service des eaux : trois niveaux de bureaux et des ateliers au rez-de-chaussée. Elle vise le niveau d\'un bâtiment passif.<br/><br/>Le projet prévoit une forte isolation par l\'extérieur, une sous-station raccordée à un réseau de chaleur urbain, une ventilation double flux, des modules photovoltaïques et une ventilation naturelle la nuit en été.<br/><br/>Tu travailles pour le bureau d\'études. Tu dois expliquer le fonctionnement de ces équipements et valider les choix techniques. Les cinq parties sont indépendantes.',
  documents: [
    {
      titre: 'Document 1. Consommations et bilan annuel',
      html: 'Consommation d\'énergie primaire par an :<table><thead><tr><th>Zone</th><th>Surface</th><th>Avant rénovation</th><th>Après rénovation</th></tr></thead><tbody><tr><td>Atelier</td><td>210 m²</td><td>149,1 kWh/m²</td><td>75,3 kWh/m²</td></tr><tr><td>Bureaux</td><td>2 129 m²</td><td>168 kWh/m²</td><td>39,8 kWh/m²</td></tr><tr><td>Ensemble</td><td>2 339 m²</td><td>166 kWh/m²</td><td>43 kWh/m²</td></tr></tbody></table>Bilan annuel du bâtiment rénové :<table><thead><tr><th>Poste</th><th>Énergie (kWh/m² par an)</th></tr></thead><tbody><tr><td>Déperditions totales</td><td>33,5</td></tr><tr><td>Apports solaires</td><td>8,1</td></tr><tr><td>Apports internes : occupants, éclairage, ordinateurs</td><td>16,5</td></tr><tr><td>Chauffage</td><td>8,9</td></tr></tbody></table>'
    },
    {
      titre: 'Document 2. Mur de façade et isolants',
      html: 'Un mur à ossature bois est posé devant la façade existante, sur 1 366 m².<table><thead><tr><th>Élément</th><th>Épaisseur</th><th>Conductivité thermique</th><th>Résistance thermique</th></tr></thead><tbody><tr><td>Façade existante</td><td>0,303 m</td><td></td><td>2,282 m²·K/W</td></tr><tr><td>Ouate de cellulose</td><td>0,22 m</td><td>0,035 W/(m·K)</td><td>à calculer</td></tr><tr><td>Fibre de bois</td><td>0,06 m</td><td>0,036 W/(m·K)</td><td>à calculer</td></tr><tr><td>Résistances superficielles, total</td><td></td><td></td><td>0,17 m²·K/W</td></tr></tbody></table>Caractéristiques des isolants. L\'énergie grise et l\'effet de serre sont donnés par m² posé, pour 50 ans.<table><thead><tr><th>Donnée</th><th>Polystyrène</th><th>Ouate de cellulose</th><th>Fibre de bois</th></tr></thead><tbody><tr><td>Origine</td><td>Pétrochimie</td><td>Papier recyclé</td><td>Végétale</td></tr><tr><td>Énergie grise (kWh)</td><td>89</td><td>2</td><td>31</td></tr><tr><td>Effet de serre (kg équivalent CO₂)</td><td>14</td><td>−10</td><td>−6</td></tr><tr><td>Chaleur massique (J/(kg·K))</td><td>1 450</td><td>1 600 à 2 100</td><td>1 800 à 2 100</td></tr><tr><td>Masse volumique (kg/m³)</td><td>7 à 30</td><td>40 à 65</td><td>90 à 110</td></tr><tr><td>Prix pour une même résistance (€/m²)</td><td>14 à 21</td><td>6 à 16</td><td>19 à 40</td></tr></tbody></table>Une valeur négative signifie que le matériau stocke plus de CO₂ que sa fabrication n\'en rejette.'
    },
    {
      titre: 'Document 3. Données économiques et environnementales',
      html: 'Chaleur du réseau urbain : 0,05 € TTC par kWh.<br/>Mur à ossature bois posé : 150 € TTC par m².<br/>Économie de chaleur attendue avec ce mur : 28 000 kWh par an.<br/><br/>Le réseau est alimenté à 80 % par de la biomasse et à 20 % par du gaz naturel. La biomasse rejette 13 g de CO₂ par kWh, le gaz naturel 243 g de CO₂ par kWh.'
    },
    {
      titre: 'Document 4. Besoins et abonnement au réseau de chaleur',
      html: '<strong>Eau chaude sanitaire des ateliers.</strong> 10 douches de 4 L/min chacune, débit compté à 60 °C. L\'eau froide est à 10 °C. La pointe dure au plus 15 min.<br/><br/><strong>Chauffage.</strong> Déperditions de 27 W/m² pour 2 339 m². La puissance est majorée de 10 %.<br/><br/><strong>Abonnement.</strong> Il coûte 64 € hors taxes par an et par kW souscrit. Le taux de TVA retenu pour l\'étude est de 5,5 %.<br/><br/>Pour l\'eau : $c = 4{,}18\\ \\text{kJ/(kg·K)}$ et 1 L pèse 1 kg. Les puissances s\'arrondissent au kW supérieur.'
    },
    {
      titre: 'Document 5. Schéma de la sous-station',
      html: `<svg viewBox="0 0 360 312" role="img" aria-labelledby="ba1-t ba1-d"><title id="ba1-t">Sous-station et production d'eau chaude sanitaire</title><desc id="ba1-d">Un échangeur relie le réseau de chaleur urbain à deux collecteurs. Les collecteurs alimentent le circuit des radiateurs et la charge d'un ballon. Le ballon alimente un second échangeur qui chauffe l'eau sanitaire.</desc>
<path class="trait-doux" d="M4 230H60M4 270H60M80 230H110M80 270H120M130 230V50M165 50V270M165 190H130M190 230V130H235M235 205H215V270M275 120H322M322 205H275M290 205V120M338 125H358M338 195H358"/>
<path class="pointille" d="M32 262V206H94V230M119 190H98V110H130M98 110H62M290 112V94H349V125"/>
<rect class="point" x="108" y="20" width="80" height="30"/>
<text class="texte" x="148" y="40" font-size="13" text-anchor="middle">Radiateurs</text>
<path class="point" d="M124 62H136L124 78H136Z"/>
<circle class="point" cx="130" cy="150" r="9"/>
<path class="trait" d="M122.8 154.32L130 141L137.2 154.32"/>
<path class="point" d="M124 182H136L124 198H136Z"/>
<path class="point" d="M130 190L139 184V196Z"/>
<rect class="point" x="60" y="215" width="20" height="70"/>
<path class="trait" d="M60 285L80 215"/>
<path class="point" d="M24 264V276L40 264V276Z"/>
<rect class="point" x="108" y="225" width="92" height="10"/>
<rect class="point" x="118" y="265" width="107" height="10"/>
<rect class="point" x="235" y="100" width="40" height="130"/>
<text class="texte" x="255" y="166" font-size="13" text-anchor="middle">Ballon</text>
<circle class="point" cx="212" cy="130" r="8"/>
<path class="trait" d="M208.16 123.6L220 130L208.16 136.4"/>
<path class="point" d="M282 114V126L298 114V126Z"/>
<path class="point" d="M290 120L284 129H296Z"/>
<circle class="point" cx="308" cy="120" r="7"/>
<path class="trait" d="M304.64 114.4L315 120L304.64 125.6"/>
<rect class="point" x="322" y="108" width="16" height="106"/>
<path class="trait" d="M322 214L338 108"/>
<circle class="trait-doux" cx="130" cy="110" r="1.5"/>
<circle class="trait-doux" cx="165" cy="190" r="1.5"/>
<circle class="trait-doux" cx="290" cy="205" r="1.5"/>
<circle class="trait-doux" cx="94" cy="230" r="1.5"/>
<circle class="trait-doux" cx="349" cy="125" r="1.5"/>
<text class="texte" x="148" y="154" font-size="13" text-anchor="middle">P1</text>
<text class="texte" x="118" y="184" font-size="13" text-anchor="end">V2</text>
<text class="texte" x="32" y="291" font-size="13" text-anchor="middle">V1</text>
<text class="texte" x="212" y="150" font-size="13" text-anchor="middle">P2</text>
<text class="texte" x="308" y="140" font-size="13" text-anchor="middle">P3</text>
<text class="texte" x="290" y="88" font-size="13" text-anchor="middle">V3</text>
<path class="trait-doux" d="M126 93L130 86L134 93"/>
<path class="trait-doux" d="M161 77L165 84L169 77"/>
<path class="trait-doux" d="M49 226L56 230L49 234"/>
<path class="trait-doux" d="M13 266L6 270L13 274"/>
<path class="trait-doux" d="M157 186L150 190L157 194"/>
<path class="trait-doux" d="M186 182L190 175L194 182"/>
<path class="trait-doux" d="M211 233L215 240L219 233"/>
<path class="trait-doux" d="M349 121L356 125L349 129"/>
<path class="trait-doux" d="M349 191L342 195L349 199"/>
<text class="accent" x="12" y="222" font-size="13" text-anchor="middle">a</text>
<text class="accent" x="178" y="104" font-size="13" text-anchor="middle">b</text>
<text class="accent" x="202" y="190" font-size="13" text-anchor="middle">c</text>
<text class="accent" x="306" y="222" font-size="13" text-anchor="middle">d</text>
<text class="accent" x="350" y="182" font-size="13" text-anchor="middle">e</text>
<text class="texte" x="4" y="100" font-size="13">Température</text>
<text class="texte" x="4" y="116" font-size="13">extérieure</text>
<text class="texte" x="70" y="305" font-size="13" text-anchor="middle">Échangeur 1</text>
<text class="texte" x="320" y="238" font-size="13" text-anchor="middle">Échangeur 2</text>
</svg>La vanne V1 règle à 70 °C la température au départ de l'échangeur 1 : elle s'ouvre si l'eau est trop froide et se ferme si elle est trop chaude. Elle est fermée quand aucun circuit ne demande de chaleur.<br/><br/>Chaque radiateur possède une vanne à deux voies, motorisée ou thermostatique. L'eau sanitaire doit sortir de l'échangeur 2 à 60 °C.`
    },
    {
      titre: 'Document 6. Ventilation de la salle de réunion',
      html: 'La salle a une surface de 33 m². On prévoit une personne par m² au maximum.<br/><br/>Débits minimaux d\'air neuf par occupant :<table><thead><tr><th>Local</th><th>Débit</th></tr></thead><tbody><tr><td>Bureau</td><td>25 m³/h</td></tr><tr><td>Salle de réunion, restaurant, commerce</td><td>30 m³/h</td></tr><tr><td>Atelier avec travail physique léger</td><td>45 m³/h</td></tr></tbody></table>Une sonde mesure le CO₂ de la salle. Un régulateur commande deux registres motorisés, un sur le soufflage et un sur la reprise. Au-dessus de 1 100 ppm, le débit est maximal. Il reste maximal jusqu\'à ce que le taux ait baissé de 300 ppm, puis il revient à 12 % du maximum.'
    },
    {
      titre: 'Document 7. Centrale de traitement d\'air',
      html: 'La centrale doit fournir 4 000 m³/h d\'air neuf avec une pression de 300 Pa. Le bureau d\'études a choisi la taille D.<table><thead><tr><th>Taille</th><th>Débit maximal sous 300 Pa</th></tr></thead><tbody><tr><td>A</td><td>3 600 m³/h</td></tr><tr><td>B</td><td>4 000 m³/h</td></tr><tr><td>C</td><td>5 000 m³/h</td></tr><tr><td>D</td><td>6 000 m³/h</td></tr></tbody></table>Dans la centrale, l\'air neuf traverse une roue hygroscopique d\'efficacité 84 %, puis une batterie électrique. Il est soufflé à 19 °C. En hiver, l\'air neuf est à −7 °C et 2,0 g/kg d\'air sec. L\'air repris est à 19 °C.'
    },
    {
      titre: 'Document 8. Installation photovoltaïque',
      html: `<svg viewBox="0 0 360 222" role="img" aria-labelledby="ba2-t ba2-d"><title id="ba2-t">Raccordement des modules photovoltaïques aux deux tableaux</title><desc id="ba2-d">Deux champs de modules alimentent chacun un appareil a, puis un appareil b. Leur production commune va vers le tableau 1 par le contact 1, ou vers le tableau 2 par le contact 2. Chaque tableau est aussi relié au réseau public.</desc>
<path class="trait-doux" d="M84 71H172V139H84M172 105H186M186 71V139M186 71H196M212 71H225M186 139H196M212 139H225M285 71H350M285 139H350M240 56V38M240 154V180"/>
<path class="pointille" d="M350 30V160M204 68V136"/>
<rect class="point" x="2" y="51" width="84" height="40"/>
<text class="texte" x="44" y="67.5" font-size="13" text-anchor="middle">Atelier</text>
<text class="texte" x="44" y="83.5" font-size="13" text-anchor="middle">49 modules</text>
<rect class="point" x="2" y="119" width="84" height="40"/>
<text class="texte" x="44" y="135.5" font-size="13" text-anchor="middle">Bureaux</text>
<text class="texte" x="44" y="151.5" font-size="13" text-anchor="middle">205 modules</text>
<rect class="point" x="98" y="59" width="24" height="24"/>
<path class="trait" d="M98 83L122 59"/>
<rect class="point" x="136" y="62" width="24" height="18"/>
<path class="trait" d="M140 71H143L153 66M153 71H156"/>
<path class="trait" d="M196 71L211 63"/>
<rect class="point" x="98" y="127" width="24" height="24"/>
<path class="trait" d="M98 151L122 127"/>
<rect class="point" x="136" y="130" width="24" height="18"/>
<path class="trait" d="M140 139H143L153 134M153 139H156"/>
<path class="trait" d="M196 139L211 131"/>
<text class="accent" x="110" y="52" font-size="13" text-anchor="middle">a</text>
<text class="accent" x="148" y="52" font-size="13" text-anchor="middle">b</text>
<text class="accent" x="110" y="176" font-size="13" text-anchor="middle">a</text>
<text class="accent" x="148" y="176" font-size="13" text-anchor="middle">b</text>
<text class="accent" x="204" y="54" font-size="13" text-anchor="middle">1</text>
<text class="accent" x="204" y="160" font-size="13" text-anchor="middle">2</text>
<text class="accent" x="209" y="109" font-size="13">c</text>
<rect class="point" x="225" y="56" width="60" height="30"/>
<text class="texte" x="255" y="75.5" font-size="13" text-anchor="middle">TGBT 1</text>
<rect class="point" x="225" y="124" width="60" height="30"/>
<text class="texte" x="255" y="143.5" font-size="13" text-anchor="middle">TGBT 2</text>
<rect class="point" x="300" y="58" width="36" height="26"/>
<text class="texte" x="318" y="75.5" font-size="13" text-anchor="middle">PL1</text>
<rect class="point" x="300" y="126" width="36" height="26"/>
<text class="texte" x="318" y="143.5" font-size="13" text-anchor="middle">PL2</text>
<circle class="trait-doux" cx="172" cy="105" r="1.5"/>
<circle class="trait-doux" cx="186" cy="105" r="1.5"/>
<path class="trait-doux" d="M236 45L240 38L244 45"/>
<path class="trait-doux" d="M236 173L240 180L244 173"/>
<text class="texte" x="230" y="32" font-size="13" text-anchor="middle">Récepteurs</text>
<text class="texte" x="240" y="198" font-size="13" text-anchor="middle">Récepteurs</text>
<text class="texte" x="358" y="18" font-size="13" text-anchor="end">Réseau public</text>
</svg>Chaque module a une puissance crête de 395 W. Les modules de l'atelier sont orientés au sud, ceux des bureaux à l'est et à l'ouest.<br/><br/>TGBT signifie « tableau général basse tension ». PL1 et PL2 sont les points de livraison du réseau public.<br/><br/>La gestion technique du bâtiment dirige la production vers le tableau qui consomme le plus. Les contacts 1 et 2 ne peuvent jamais être fermés ensemble.<br/><br/>Énergie autoconsommée : 59 700 kWh par an. Surplus vendu : 30 500 kWh par an.<br/>Électricité achetée : 0,25 € TTC par kWh. Surplus vendu : 0,1107 € TTC par kWh.`
    },
    {
      titre: 'Document 9. Ventilation nocturne',
      html: `L'été, des ouvrants motorisés s'ouvrent de 21 h à 7 h. Il faut que l'air intérieur soit plus chaud que l'air extérieur de plus de 3 °C et que le vent soit nul.<br/><br/>Deux modules commandent deux zones du deuxième étage. Chaque zone possède une sonde double, de température et d'humidité.<svg viewBox="0 0 360 256" role="img" aria-labelledby="ba3-t ba3-d"><title id="ba3-t">Bornes de la sonde, du module et de l'ouvrant motorisé</title><desc id="ba3-d">La sonde a quatre bornes : 24 V, 0 V, S1 et S2. Le module a en haut les bornes U1, U2, G0, U3, U4, G0 et en bas les bornes O1, O2, C1, O3, O4, C2. L'ouvrant a trois bornes : N, Z et A.</desc>
<rect class="point" x="60" y="14" width="240" height="38"/>
<text class="texte" x="68" y="38" font-size="13">Sonde</text>
<rect class="point" x="133" y="45" width="14" height="14"/>
<text class="texte" x="140" y="40" font-size="13" text-anchor="middle">24 V</text>
<rect class="point" x="173" y="45" width="14" height="14"/>
<text class="texte" x="180" y="40" font-size="13" text-anchor="middle">0 V</text>
<rect class="point" x="213" y="45" width="14" height="14"/>
<text class="texte" x="220" y="40" font-size="13" text-anchor="middle">S1</text>
<rect class="point" x="253" y="45" width="14" height="14"/>
<text class="texte" x="260" y="40" font-size="13" text-anchor="middle">S2</text>
<rect class="point" x="20" y="96" width="320" height="64"/>
<text class="texte" x="180" y="133" font-size="13" text-anchor="middle">Module entrées et sorties</text>
<rect class="point" x="38" y="89" width="14" height="14"/>
<text class="texte" x="45" y="84" font-size="13" text-anchor="middle">U1</text>
<rect class="point" x="88" y="89" width="14" height="14"/>
<text class="texte" x="95" y="84" font-size="13" text-anchor="middle">U2</text>
<rect class="point" x="138" y="89" width="14" height="14"/>
<text class="texte" x="145" y="84" font-size="13" text-anchor="middle">G0</text>
<rect class="point" x="208" y="89" width="14" height="14"/>
<text class="texte" x="215" y="84" font-size="13" text-anchor="middle">U3</text>
<rect class="point" x="258" y="89" width="14" height="14"/>
<text class="texte" x="265" y="84" font-size="13" text-anchor="middle">U4</text>
<rect class="point" x="308" y="89" width="14" height="14"/>
<text class="texte" x="315" y="84" font-size="13" text-anchor="middle">G0</text>
<rect class="point" x="38" y="153" width="14" height="14"/>
<text class="texte" x="45" y="182" font-size="13" text-anchor="middle">O1</text>
<rect class="point" x="88" y="153" width="14" height="14"/>
<text class="texte" x="95" y="182" font-size="13" text-anchor="middle">O2</text>
<rect class="point" x="138" y="153" width="14" height="14"/>
<text class="texte" x="145" y="182" font-size="13" text-anchor="middle">C1</text>
<rect class="point" x="208" y="153" width="14" height="14"/>
<text class="texte" x="215" y="182" font-size="13" text-anchor="middle">O3</text>
<rect class="point" x="258" y="153" width="14" height="14"/>
<text class="texte" x="265" y="182" font-size="13" text-anchor="middle">O4</text>
<rect class="point" x="308" y="153" width="14" height="14"/>
<text class="texte" x="315" y="182" font-size="13" text-anchor="middle">C2</text>
<rect class="point" x="90" y="206" width="180" height="40"/>
<text class="texte" x="98" y="232" font-size="13">Ouvrant</text>
<rect class="point" x="163" y="199" width="14" height="14"/>
<text class="texte" x="170" y="230" font-size="13" text-anchor="middle">N</text>
<rect class="point" x="198" y="199" width="14" height="14"/>
<text class="texte" x="205" y="230" font-size="13" text-anchor="middle">Z</text>
<rect class="point" x="233" y="199" width="14" height="14"/>
<text class="texte" x="240" y="230" font-size="13" text-anchor="middle">A</text>
</svg><table><thead><tr><th>Appareil</th><th>Bornes</th></tr></thead><tbody><tr><td>Module, entrées</td><td>U1 à U4 : entrées universelles. G0 : commun des entrées</td></tr><tr><td>Module, sorties</td><td>O1 et O2 : contacts à relais avec le commun C1. O3 et O4 : contacts à relais avec le commun C2</td></tr><tr><td>Sonde</td><td>24 V et 0 V : alimentation. S1 : signal 0-10 V de température. S2 : signal 0-10 V d'humidité</td></tr><tr><td>Ouvrant (230 V)</td><td>N : neutre. Z : phase pour fermer. A : phase pour ouvrir</td></tr></tbody></table>Le second module est une extension de 12 sorties à relais. Chaque relais commute 3 A sous 230 V.`
    }
  ],
  parties: [
    {
      titre: 'Renforcement de l\'isolation',
      intro: 'La façade reçoit un mur à ossature bois rempli d\'isolants biosourcés.',
      questions: [
        {
          enonce: 'Le dispositif de réduction des consommations du secteur tertiaire vise les bâtiments de plus de 1 000 m². Cite trois exemples de bâtiments tertiaires. Le programme de rénovation reprend son objectif pour 2050 : réduire la consommation de 60 %. Calcule la réduction obtenue ici, en énergie primaire, et conclus.',
          documents: [0],
          points: 1,
          correction: [
            'Exemples : bureaux, écoles, hôpitaux, commerces, hôtels.',
            'Réduction obtenue :$$\\begin{aligned} \\dfrac{166 - 43}{166} &= \\dfrac{123}{166} \\\\[8pt] \\dfrac{123}{166} &\\approx 0{,}74 = 74\\ \\% \\end{aligned}$$',
            '74 % dépasse 60 % : l\'objectif du programme est atteint.'
          ]
        },
        {
          enonce: 'Explique la différence entre une réglementation thermique et un label thermique.',
          documents: [],
          points: 0.5,
          correction: [
            'Une réglementation est obligatoire. Elle fixe les exigences minimales que tout projet concerné doit respecter.',
            'Un label est une démarche volontaire. Il récompense un bâtiment plus performant que le minimum exigé, après vérification par un organisme.'
          ]
        },
        {
          enonce: 'Quelle part des déperditions les apports gratuits couvrent-ils ? Donne un intérêt et un inconvénient de ces apports.',
          documents: [0],
          points: 0.5,
          correction: [
            'Part des apports gratuits :$$\\begin{aligned} \\dfrac{8{,}1 + 16{,}5}{33{,}5} &= \\dfrac{24{,}6}{33{,}5} \\\\[8pt] \\dfrac{24{,}6}{33{,}5} &\\approx 0{,}73 = 73\\ \\% \\end{aligned}$$',
            'Intérêt : ils réduisent fortement le besoin de chauffage, qui n\'est plus que de 8,9 kWh/m² par an.',
            'Inconvénient : en été, ils s\'accumulent dans un bâtiment très isolé et provoquent des surchauffes.'
          ]
        },
        {
          enonce: 'Donne trois intérêts de la ouate de cellulose ou de la fibre de bois par rapport au polystyrène.',
          documents: [1],
          points: 0.75,
          correction: [
            'Trois réponses parmi celles-ci suffisent.',
            'Origine : ces isolants sont biosourcés ou recyclés, alors que le polystyrène vient du pétrole.',
            'Climat : ils stockent du CO₂ (−10 et −6 kg par m²), alors que le polystyrène en rejette 14.',
            'Énergie grise : leur fabrication demande moins d\'énergie, 2 et 31 kWh par m² au lieu de 89.',
            'Confort d\'été : plus lourds et de chaleur massique plus élevée, ils retardent l\'entrée de la chaleur.',
            'Prix : à résistance égale, la ouate de cellulose est l\'isolant le moins cher du tableau.'
          ]
        },
        {
          enonce: 'Avant travaux, le coefficient $U$ de la façade est de 0,407 W/(m²·K). Calcule le coefficient $U$ de la façade isolée et conclus.',
          documents: [1],
          points: 1,
          correction: [
            'Résistance de la ouate de cellulose :$$\\begin{aligned} R_1 &= \\dfrac{e}{\\lambda} = \\dfrac{0{,}22}{0{,}035} \\\\[8pt] R_1 &\\approx 6{,}286\\ \\text{m}^2\\text{·K/W} \\end{aligned}$$',
            'Résistance de la fibre de bois :$$\\begin{aligned} R_2 &= \\dfrac{0{,}06}{0{,}036} \\approx 1{,}667\\ \\text{m}^2\\text{·K/W} \\end{aligned}$$',
            'Résistance totale :$$\\begin{aligned} R &= 2{,}282 + 6{,}286 \\\\[8pt] &\\quad + 1{,}667 + 0{,}17 \\\\[8pt] R &= 10{,}405\\ \\text{m}^2\\text{·K/W} \\end{aligned}$$',
            'Coefficient de transmission :$$\\begin{aligned} U &= \\dfrac{1}{R} = \\dfrac{1}{10{,}405} \\\\[8pt] U &\\approx 0{,}096\\ \\text{W/(m}^2\\text{·K)} \\end{aligned}$$',
            '$$\\begin{aligned} \\dfrac{0{,}407}{0{,}096} &\\approx 4{,}2 \\end{aligned}$$',
            'Les déperditions de la façade sont divisées par 4 environ. C\'est cohérent avec l\'objectif d\'un bâtiment passif.'
          ]
        },
        {
          enonce: 'Calcule l\'économie annuelle due au mur à ossature bois, puis son temps de retour, avec un prix de l\'énergie constant.',
          documents: [1, 2],
          points: 0.75,
          correction: [
            'Économie annuelle :$$\\begin{aligned} G &= 28\\,000 \\times 0{,}05 = 1\\,400\\ \\text{€} \\end{aligned}$$',
            'Investissement :$$\\begin{aligned} I &= 1\\,366 \\times 150 = 204\\,900\\ \\text{€} \\end{aligned}$$',
            'Temps de retour :$$\\begin{aligned} t &= \\dfrac{I}{G} = \\dfrac{204\\,900}{1\\,400} \\\\[8pt] t &\\approx 146\\ \\text{ans} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Vérifie que la chaleur du réseau rejette 59 g de CO₂ par kWh. Calcule les émissions évitées par le mur en 50 ans, puis le CO₂ stocké dans ses deux isolants, en tonnes. Conclus sur l\'intérêt économique et environnemental du mur.',
          documents: [1, 2],
          points: 1,
          correction: [
            'Contenu en CO₂ de la chaleur :$$\\begin{aligned} & 0{,}80 \\times 13 + 0{,}20 \\times 243 \\\\[8pt] &= 10{,}4 + 48{,}6 = 59\\ \\text{g/kWh} \\end{aligned}$$',
            'Émissions évitées en 50 ans :$$\\begin{aligned} m_1 &= 28\\,000 \\times 50 \\times 59 \\\\[8pt] m_1 &= 82\\,600\\,000\\ \\text{g} = 82{,}6\\ \\text{t} \\end{aligned}$$',
            'CO₂ stocké dans les isolants :$$\\begin{aligned} m_2 &= 1\\,366 \\times (10 + 6) \\\\[8pt] m_2 &= 21\\,856\\ \\text{kg} \\approx 21{,}9\\ \\text{t} \\end{aligned}$$',
            'Sur le seul plan économique, le mur n\'est pas rentable : 146 ans dépassent la durée de vie de 50 ans.',
            'Sur le plan environnemental, il évite ou stocke environ 104,5 t de CO₂. Il améliore aussi le confort et protège la façade. Le choix se justifie par l\'environnement et le confort, pas par la facture.'
          ]
        },
        {
          enonce: 'Le dossier de consultation des entreprises contient déjà le règlement de consultation et l\'acte d\'engagement. Cite deux autres pièces, avec leur sigle et leur signification.',
          documents: [],
          points: 0.5,
          correction: [
            'Deux réponses parmi celles-ci suffisent.',
            'CCTP : cahier des clauses techniques particulières. Il décrit les travaux et les matériels.',
            'CCAP : cahier des clauses administratives particulières. Il fixe les délais, les paiements et les pénalités.',
            'DPGF : décomposition du prix global et forfaitaire. Elle détaille le prix par poste.'
          ]
        }
      ]
    },
    {
      titre: 'Réseau de chaleur et eau chaude sanitaire',
      intro: 'Les ateliers ont besoin de beaucoup d\'eau chaude à la fin de la journée. Dans les bureaux, les besoins sont très faibles.',
      questions: [
        {
          enonce: 'Dans les bureaux, chaque bloc sanitaire a son petit ballon électrique. Quel est l\'intérêt technique de cette solution ?',
          documents: [],
          points: 0.5,
          correction: [
            'Les points de puisage sont dispersés et consomment peu. Une production centrale demanderait de longues tuyauteries et une boucle maintenue chaude en permanence.',
            'La production sur place supprime ces pertes de chaleur, réduit l\'attente au robinet et limite le volume d\'eau tiède, favorable aux légionelles.'
          ]
        },
        {
          enonce: 'Dans les ateliers, l\'eau chaude est produite sans stockage d\'eau sanitaire, pour limiter le risque de légionelles. Calcule la puissance nécessaire quand les dix douches fonctionnent ensemble. Déduis-en l\'inconvénient majeur de la production instantanée.',
          documents: [3],
          points: 1,
          correction: [
            'Débit massique :$$\\begin{aligned} q_m &= \\dfrac{10 \\times 4}{60} \\approx 0{,}667\\ \\text{kg/s} \\end{aligned}$$',
            'Puissance :$$\\begin{aligned} P &= q_m \\times c \\times \\Delta\\theta \\\\[8pt] P &= 0{,}667 \\times 4{,}18 \\times (60 - 10) \\\\[8pt] P &\\approx 139{,}3\\ \\text{kW} \\end{aligned}$$',
            'On retient 140 kW.',
            'Inconvénient : il faut une puissance très élevée pour un usage de 15 min. La sous-station et l\'abonnement seraient surdimensionnés le reste du temps.'
          ]
        },
        {
          enonce: 'Calcule la puissance de chauffage du bâtiment, puis la puissance totale à souscrire pour assurer en même temps le chauffage et 140 kW d\'eau chaude. Calcule l\'abonnement annuel, toutes taxes comprises.',
          documents: [3],
          points: 1,
          correction: [
            'Puissance de chauffage :$$\\begin{aligned} P_{\\text{ch}} &= 27 \\times 2\\,339 \\times 1{,}10 \\\\[8pt] P_{\\text{ch}} &\\approx 69\\,470\\ \\text{W} \\end{aligned}$$',
            'On retient 70 kW.',
            'Puissance totale :$$\\begin{aligned} P_{\\text{tot}} &= 70 + 140 = 210\\ \\text{kW} \\end{aligned}$$',
            'Abonnement :$$\\begin{aligned} A &= 210 \\times 64 = 13\\,440\\ \\text{€ HT} \\\\[8pt] A &= 13\\,440 \\times 1{,}055 \\\\[8pt] A &\\approx 14\\,179\\ \\text{€ TTC} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'La maîtrise d\'œuvre ajoute un ballon d\'eau de chauffage qui stocke l\'énergie de la pointe. La puissance souscrite est alors limitée à celle du chauffage. Calcule l\'économie annuelle sur l\'abonnement, toutes taxes comprises.',
          documents: [3],
          points: 0.5,
          correction: [
            'La puissance souscrite passe de 210 à 70 kW, soit 140 kW de moins :$$\\begin{aligned} \\Delta A &= 140 \\times 64 \\times 1{,}055 \\\\[8pt] \\Delta A &\\approx 9\\,453\\ \\text{€ TTC} \\end{aligned}$$',
            'L\'abonnement est divisé par trois : il reste environ 4 726 € par an.'
          ]
        },
        {
          enonce: 'Sur le schéma, les circuits portent les lettres a à e. Associe chaque lettre à son circuit : charge du ballon, eau sanitaire, réseau de chaleur urbain, chauffage du bâtiment, circuit primaire de production d\'eau chaude.',
          documents: [4],
          points: 0.75,
          correction: [
            '<table><thead><tr><th>Lettre</th><th>Circuit</th></tr></thead><tbody><tr><td>a</td><td>Réseau de chaleur urbain</td></tr><tr><td>b</td><td>Chauffage du bâtiment</td></tr><tr><td>c</td><td>Charge du ballon</td></tr><tr><td>d</td><td>Circuit primaire de production d\'eau chaude, du ballon à l\'échangeur 2</td></tr><tr><td>e</td><td>Eau sanitaire</td></tr></tbody></table>',
            'Le ballon contient de l\'eau de chauffage. L\'eau sanitaire ne passe que dans l\'échangeur 2 : elle n\'est jamais stockée.'
          ]
        },
        {
          enonce: 'Justifie la vitesse variable de la pompe P1. Explique ensuite le rôle et le fonctionnement des vannes à trois voies V2 et V3, sur le modèle de la description de V1.',
          documents: [4],
          points: 1,
          correction: [
            'Pompe P1 : quand les pièces sont assez chaudes, les vannes des radiateurs se ferment et le débit nécessaire diminue. La pompe ralentit : elle consomme moins et évite les bruits dus à une pression trop forte.',
            'Vanne V2 : elle règle la température de départ des radiateurs. La consigne dépend de la température extérieure (loi d\'eau). Si le départ est trop chaud, V2 laisse passer plus d\'eau de retour. S\'il est trop froid, elle laisse passer plus d\'eau du collecteur.',
            'Vanne V3 : elle règle l\'eau sanitaire à 60 °C à la sortie de l\'échangeur 2. Si l\'eau sanitaire est trop chaude, V3 mélange plus d\'eau de retour à l\'eau du ballon. Si elle est trop froide, elle prend plus d\'eau chaude au ballon. Près des douches, un mitigeur abaisse ensuite la température pour éviter les brûlures.'
          ]
        },
        {
          enonce: 'Pendant la charge du ballon, le chauffage est arrêté et toute la puissance de 70 kW va au ballon. Vérifie que le ballon doit stocker 126 000 kJ pour une pointe de 15 min à 140 kW, puis calcule la durée de la charge. Pourquoi cet arrêt du chauffage n\'est-il pas gênant ? Donne un avantage et un inconvénient du ballon.',
          documents: [3, 4],
          points: 1,
          correction: [
            'Énergie de la pointe :$$\\begin{aligned} E &= 140 \\times 15 \\times 60 \\\\[8pt] E &= 126\\,000\\ \\text{kJ} \\end{aligned}$$',
            'Durée de la charge :$$\\begin{aligned} t &= \\dfrac{E}{P} = \\dfrac{126\\,000}{70} \\\\[8pt] t &= 1\\,800\\ \\text{s} = 30\\ \\text{min} \\end{aligned}$$',
            'Le bâtiment est très isolé : il perd peu de chaleur. En 30 min sans chauffage, sa température baisse à peine.',
            'Avantage : la puissance souscrite est divisée par trois, sans stocker d\'eau sanitaire.',
            'Inconvénient : le ballon prend de la place, coûte à l\'achat et perd un peu de chaleur. Une seconde pointe juste après la première serait mal couverte.'
          ]
        }
      ]
    },
    {
      titre: 'Ventilation double flux',
      intro: 'La ventilation des salles de réunion s\'adapte au nombre d\'occupants.',
      questions: [
        {
          enonce: 'Pour la salle de réunion, donne le nombre maximal de personnes et le débit d\'air neuf par personne. Calcule le débit maximal, puis le débit minimal.',
          documents: [5],
          points: 0.75,
          correction: [
            'La salle peut accueillir 33 personnes. Pour une salle de réunion, il faut 30 m³/h par personne.',
            'Débit maximal :$$\\begin{aligned} q_{\\text{max}} &= 33 \\times 30 = 990\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
            'Débit minimal :$$\\begin{aligned} q_{\\text{min}} &= 0{,}12 \\times 990 \\approx 119\\ \\text{m}^3\\text{/h} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Liste les points d\'entrée et de sortie du régulateur et donne leur type : entrée ou sortie, analogique ou tout ou rien. Trace le graphe d\'ouverture des registres selon le taux de CO₂, avec toutes les valeurs.',
          documents: [5],
          points: 0.75,
          correction: [
            '<table><thead><tr><th>Point</th><th>Type</th></tr></thead><tbody><tr><td>Sonde de CO₂</td><td>Entrée analogique (AI)</td></tr><tr><td>Registre de soufflage</td><td>Sortie analogique (AO)</td></tr><tr><td>Registre de reprise</td><td>Sortie analogique (AO)</td></tr></tbody></table>',
            'Les registres prennent deux positions, 12 % et 100 %. La position de 12 % demande un signal réglable : la sortie est donc analogique.',
            'Seuil de retour au débit réduit :$$\\begin{aligned} 1\\,100 - 300 &= 800\\ \\text{ppm} \\end{aligned}$$',
            `<svg viewBox="0 0 360 206" role="img" aria-labelledby="ba4-t ba4-d"><title id="ba4-t">Ouverture des registres selon le CO₂</title><desc id="ba4-d">Cycle à hystérésis : les registres passent de 12 à 100 % quand le taux dépasse 1 100 ppm, et reviennent à 12 % quand il descend sous 800 ppm.</desc>
<path class="axe" d="M50 20V160H345"/>
<path class="trait" d="M50 145H240V45M240 45H340M240 45H165V145"/>
<path class="pointille" d="M165 145V160M240 145V160M50 45H165"/>
<path class="trait" d="M236 97L240 90L244 97"/>
<path class="trait" d="M161 103L165 110L169 103"/>
<path class="trait" d="M203 41L196 45L203 49"/>
<path class="trait" d="M199 141L206 145L199 149"/>
<text class="texte" x="44" y="49" font-size="13" text-anchor="end">100</text>
<text class="texte" x="44" y="149" font-size="13" text-anchor="end">12</text>
<text class="texte" x="165" y="177" font-size="13" text-anchor="middle">800</text>
<text class="texte" x="240" y="177" font-size="13" text-anchor="middle">1 100</text>
<text class="texte-doux" x="56" y="18" font-size="13">Ouverture (%)</text>
<text class="texte-doux" x="345" y="200" font-size="13" text-anchor="end">CO₂ (ppm)</text>
</svg>`,
            'Entre 800 et 1 100 ppm, les registres gardent leur dernière position. Cet écart évite des changements trop fréquents.'
          ]
        },
        {
          enonce: 'La centrale choisie convient-elle au bâtiment ? Critique ce choix.',
          documents: [6],
          points: 0.5,
          correction: [
            'La taille D fournit jusqu\'à 6 000 m³/h sous 300 Pa, pour un besoin de 4 000 m³/h. Elle convient.',
            'Elle est surdimensionnée : la taille C, avec 5 000 m³/h, suffirait avec 25 % de marge. La taille B serait à sa limite, sans marge.',
            'La taille D coûte plus cher et prend plus de place. En échange, l\'air y circule moins vite : elle fait moins de bruit et consomme moins. Sa réserve de débit sert aussi à ventiler davantage pendant les nuits d\'été.'
          ]
        },
        {
          enonce: 'Calcule la température de l\'air neuf à la sortie de la roue. À cet endroit, l\'air contient 6,0 g d\'eau par kg d\'air sec. Quelle est son humidité absolue après la batterie électrique ? Calcule l\'enthalpie avant et après la batterie avec $h = 1{,}006\\,\\theta + r\\,(2\\,501 + 1{,}83\\,\\theta)$, où $r$ est en kg/kg.',
          documents: [6],
          points: 0.75,
          correction: [
            'Température après la roue :$$\\begin{aligned} \\theta_1 &= -7 + 0{,}84 \\times (19 - (-7)) \\\\[8pt] \\theta_1 &= -7 + 21{,}8 \\\\[8pt] \\theta_1 &\\approx 14{,}8\\ \\text{°C} \\end{aligned}$$',
            'La batterie électrique n\'ajoute pas d\'eau : l\'humidité absolue reste de 6,0 g/kg.',
            'Enthalpie avant la batterie :$$\\begin{aligned} h_1 &= 1{,}006 \\times 14{,}8 \\\\[8pt] &\\quad + 0{,}006 \\times (2\\,501 + 27{,}1) \\\\[8pt] h_1 &= 14{,}89 + 15{,}17 \\\\[8pt] h_1 &\\approx 30{,}1\\ \\text{kJ/kg} \\end{aligned}$$',
            'Enthalpie après la batterie :$$\\begin{aligned} h_2 &= 1{,}006 \\times 19 \\\\[8pt] &\\quad + 0{,}006 \\times (2\\,501 + 34{,}8) \\\\[8pt] h_2 &= 19{,}11 + 15{,}21 \\\\[8pt] h_2 &\\approx 34{,}3\\ \\text{kJ/kg} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Calcule la puissance de la batterie électrique pour 4 000 m³/h soufflés. Le volume spécifique de l\'air soufflé est de 0,836 m³/kg d\'air sec, et l\'enthalpie passe de 30,1 à 34,3 kJ/kg.',
          documents: [6],
          points: 0.5,
          correction: [
            'Débit massique :$$\\begin{aligned} q_m &= \\dfrac{4\\,000}{3\\,600 \\times 0{,}836} \\\\[8pt] q_m &\\approx 1{,}33\\ \\text{kg/s} \\end{aligned}$$',
            'Puissance :$$\\begin{aligned} P &= q_m \\times (h_2 - h_1) \\\\[8pt] P &= 1{,}33 \\times (34{,}3 - 30{,}1) \\\\[8pt] P &\\approx 5{,}6\\ \\text{kW} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Donne trois intérêts de la roue hygroscopique dans cette centrale.',
          documents: [6],
          points: 0.5,
          correction: [
            'Elle récupère 84 % de l\'écart de température. La batterie électrique reste donc petite.',
            'Elle transfère aussi une partie de l\'humidité de l\'air repris. En hiver, l\'air des bureaux est moins sec, sans humidificateur.',
            'Elle givre beaucoup moins qu\'un échangeur à plaques, car l\'eau est captée par la roue au lieu de couler en condensats.',
            'Autre réponse possible : on peut l\'arrêter ou la ralentir en été pour rafraîchir le bâtiment la nuit.'
          ]
        }
      ]
    },
    {
      titre: 'Production photovoltaïque',
      intro: 'L\'électricité produite sert d\'abord au bâtiment. Le surplus est vendu.',
      questions: [
        {
          enonce: 'Calcule la puissance crête de l\'installation. Explique pourquoi trois orientations donnent une production plus régulière qu\'une seule dans la journée.',
          documents: [7],
          points: 0.5,
          correction: [
            'Puissance crête :$$\\begin{aligned} P_c &= (49 + 205) \\times 395 \\\\[8pt] P_c &= 100\\,330\\ \\text{W} \\approx 100\\ \\text{kW} \\end{aligned}$$',
            'Les modules à l\'est produisent surtout le matin, ceux au sud vers midi et ceux à l\'ouest l\'après-midi. La courbe de production est plus étalée et suit mieux la consommation des bureaux.'
          ]
        },
        {
          enonce: 'Décris le trajet de l\'électricité produite dans ces trois cas : le TGBT 1 consomme toute la production ; la production dépasse la consommation du TGBT 1, toujours raccordé ; le TGBT 2 consomme plus que le TGBT 1.',
          documents: [7],
          points: 0.75,
          correction: [
            'Cas 1 : le contact 1 est fermé et le contact 2 ouvert. L\'électricité va des modules aux appareils a et b, puis au TGBT 1 et à ses récepteurs. Le réseau complète si nécessaire.',
            'Cas 2 : le trajet est le même jusqu\'au TGBT 1. Le surplus traverse ensuite le TGBT 1, sort par PL1 et part vers le réseau public, où il est vendu.',
            'Cas 3 : le contact 1 s\'ouvre, puis le contact 2 se ferme. L\'électricité va au TGBT 2 et à ses récepteurs. Un surplus éventuel sort par PL2.'
          ]
        },
        {
          enonce: 'Donne le nom et la fonction des modules photovoltaïques et des repères a, b et c.',
          documents: [7],
          points: 0.5,
          correction: [
            '<table><thead><tr><th>Repère</th><th>Nom</th><th>Fonction</th></tr></thead><tbody><tr><td>Modules</td><td>Modules photovoltaïques</td><td>Transforment la lumière en courant continu</td></tr><tr><td>a</td><td>Onduleur</td><td>Transforme le courant continu en courant alternatif, adapté au réseau</td></tr><tr><td>b</td><td>Disjoncteur différentiel</td><td>Protège contre les surcharges, les courts-circuits et les défauts d\'isolement dangereux pour les personnes</td></tr><tr><td>c</td><td>Verrouillage mécanique des contacts 1 et 2</td><td>Empêche de fermer les deux contacts ensemble, donc de relier les deux tableaux entre eux</td></tr></tbody></table>'
          ]
        },
        {
          enonce: 'Les modules d\'une même chaîne sont raccordés en série. Pourquoi ?',
          documents: [],
          points: 0.25,
          correction: [
            'En série, les tensions des modules s\'ajoutent. La chaîne atteint la tension d\'entrée de l\'onduleur.',
            'Le courant reste celui d\'un seul module : les câbles sont plus fins et les pertes plus faibles.'
          ]
        },
        {
          enonce: 'Calcule la part d\'énergie autoconsommée et la part vendue, puis l\'économie, la recette de la vente et le gain annuel total. Quelle part du gain vient de l\'autoconsommation ? Conclus.',
          documents: [7],
          points: 0.75,
          correction: [
            'Énergie produite :$$\\begin{aligned} E &= 59\\,700 + 30\\,500 = 90\\,200\\ \\text{kWh} \\end{aligned}$$',
            'Parts d\'énergie :$$\\begin{aligned} \\dfrac{59\\,700}{90\\,200} &\\approx 66{,}2\\ \\% \\\\[8pt] \\dfrac{30\\,500}{90\\,200} &\\approx 33{,}8\\ \\% \\end{aligned}$$',
            'Économie d\'achat :$$\\begin{aligned} G_1 &= 59\\,700 \\times 0{,}25 = 14\\,925\\ \\text{€} \\end{aligned}$$',
            'Recette de la vente :$$\\begin{aligned} G_2 &= 30\\,500 \\times 0{,}1107 \\approx 3\\,376\\ \\text{€} \\end{aligned}$$',
            'Gain total :$$\\begin{aligned} G &= 14\\,925 + 3\\,376 = 18\\,301\\ \\text{€} \\end{aligned}$$',
            'Part de l\'autoconsommation dans le gain :$$\\begin{aligned} \\dfrac{14\\,925}{18\\,301} &\\approx 81{,}6\\ \\% \\end{aligned}$$',
            'La vente apporte les 18,4 % restants. Un kWh autoconsommé rapporte 0,25 €, contre 0,11 € s\'il est vendu : il faut consommer sur place autant que possible.'
          ]
        }
      ]
    },
    {
      titre: 'Ventilation nocturne',
      intro: 'Les bureaux ne sont pas climatisés. Le projet vise 25 °C au maximum en été.',
      questions: [
        {
          enonce: 'Explique l\'intérêt de la ventilation naturelle nocturne en été. À 23 h, il fait 26 °C dans les bureaux et 21 °C dehors, sans vent. Les ouvrants doivent-ils s\'ouvrir ?',
          documents: [8],
          points: 0.5,
          correction: [
            'La nuit, l\'air extérieur est plus frais que le bâtiment. Il refroidit les murs et les planchers. Le lendemain, cette masse froide absorbe une partie de la chaleur et limite la surchauffe, sans climatisation.',
            'Les trois conditions sont réunies : il est entre 21 h et 7 h, le vent est nul et l\'écart est de $26 - 21 = 5\\ \\text{°C}$, supérieur à 3 °C. Les ouvrants s\'ouvrent.'
          ]
        },
        {
          enonce: 'Combien d\'entrées du module faut-il pour une sonde, puis pour les deux sondes ? Combien de sorties faut-il pour un ouvrant ? Donne, sous forme de tableau, le raccordement de la première sonde et de l\'ouvrant n° 1 au module.',
          documents: [8],
          points: 0.75,
          correction: [
            'Une sonde envoie deux signaux 0-10 V. Il faut deux entrées universelles par sonde, donc quatre pour les deux sondes.',
            'Un ouvrant a un ordre d\'ouverture et un ordre de fermeture. Il faut deux sorties par ouvrant.',
            '<table><thead><tr><th>Borne</th><th>Raccordement</th></tr></thead><tbody><tr><td>Sonde, 24 V</td><td>Alimentation 24 V</td></tr><tr><td>Sonde, 0 V</td><td>0 V de l\'alimentation et borne G0 du module</td></tr><tr><td>Sonde, S1</td><td>Entrée U1</td></tr><tr><td>Sonde, S2</td><td>Entrée U2</td></tr><tr><td>Module, C1</td><td>Phase 230 V, protégée par un disjoncteur</td></tr><tr><td>Module, O1</td><td>Borne A de l\'ouvrant (ouverture)</td></tr><tr><td>Module, O2</td><td>Borne Z de l\'ouvrant (fermeture)</td></tr><tr><td>Ouvrant, N</td><td>Neutre</td></tr></tbody></table>',
            'La deuxième sonde utilise U3 et U4. L\'ouvrant n° 2 utilise O3, O4 et C2. Le module est alors complet.'
          ]
        },
        {
          enonce: 'Il reste quatre ouvrants motorisés à raccorder, ainsi que deux entrées d\'air motorisées. Chacun de ces appareils demande deux sorties. Le module d\'extension convient-il ?',
          documents: [8],
          points: 0.5,
          correction: [
            'Sorties pour les ouvrants :$$\\begin{aligned} 4 \\times 2 &= 8 \\end{aligned}$$',
            'Sorties pour les entrées d\'air :$$\\begin{aligned} 2 \\times 2 &= 4 \\end{aligned}$$',
            'Total :$$\\begin{aligned} 8 + 4 &= 12\\ \\text{sorties} \\end{aligned}$$',
            'L\'extension a exactement 12 sorties à relais, prévues pour 230 V : elle convient. Elle n\'a aucune sortie de réserve pour ajouter un appareil plus tard. Il faut aussi vérifier que la puissance de chaque moteur reste dans la limite des relais.'
          ]
        }
      ]
    }
  ]
});
