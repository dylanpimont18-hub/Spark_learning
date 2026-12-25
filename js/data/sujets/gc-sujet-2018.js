/* =========================================================
   Spark Learning – data/sujets/gc-sujet-2018.js
   Sujet d'entraînement de génie climatique : Piscine municipale raccordée au chauffage urbain
   Règles de contenu : docs/guide-contenu-al.md
   ========================================================= */

window.SUJETS.push({
  id: 'gc-sujet-2018',
  subject: 'fed',
  title: 'Piscine municipale raccordée au chauffage urbain',
  resume: 'Sous-station, déshumidification par pompe à chaleur et centrale d\'air des vestiaires d\'une piscine municipale.',
  source: 'D\'après le sujet de BTS FED, session 2018',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées.',
  presentation: 'Une ville du nord de la France construit une piscine avec plusieurs bassins, des vestiaires et des douches. La chaleur vient du réseau de chauffage urbain, par un échangeur de 750 kW installé en sous-station.<br/><br/>L\'eau des bassins s\'évapore en permanence. Une pompe à chaleur eau/eau déshumidifie l\'air du hall. La chaleur qu\'elle dégage sert à préchauffer l\'air neuf et à maintenir la température des bassins.<br/><br/>Tu travailles pour l\'entreprise de génie climatique. Tu vérifies les choix du bureau d\'études avant les travaux.',
  documents: [
    {
      titre: 'Document 1. Schéma simplifié de la sous-station',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 250" role="img" aria-labelledby="gc18-sst-t gc18-sst-d">
          <title id="gc18-sst-t">Sous-station de chauffage urbain</title>
          <desc id="gc18-sst-d">Le réseau urbain alimente un échangeur. Un circuit intermédiaire relie l'échangeur à une bouteille de découplage. De l'autre côté, une pompe alimente les départs vers la piscine. Les repères 1 à 4 désignent quatre composants. Les soupapes A et B et un vase d'expansion sont représentés.</desc>
          <path class="trait" d="M4 100H60M60 170H4"/><path class="trait" d="M84 100H350M350 170H84"/>
          <rect class="point" x="60" y="86" width="24" height="98"/><path class="trait" d="M60 184L84 86"/>
          <path class="point" d="M34 100L25 94L25 106Z"/><path class="point" d="M34 100L43 106L43 94Z"/><path class="pointille" d="M34 94V82"/><rect class="point" x="25" y="64" width="18" height="18"/><text class="texte" x="34" y="78" font-size="13" text-anchor="middle">M</text>
          <path class="trait" d="M8 96L15 100L8 104"/><path class="trait" d="M12 174L5 170L12 166"/>
          <rect class="point" x="26" y="162" width="18" height="16"/><path class="trait" d="M30 174L40 166"/><circle class="point" cx="35" cy="196" r="10"/><text class="texte" x="35" y="200.5" font-size="13" text-anchor="middle">3</text>
          <path class="trait" d="M104 100V86"/><path class="point" d="M104 78L98 86L110 86Z"/><path class="point" d="M104 78L112 84L112 72Z"/><path class="trait" d="M104 78V73L99 70L109 66L99 62"/><text class="texte" x="118" y="62" font-size="13">B</text>
          <circle class="point" cx="112" cy="170" r="11"/><path class="trait" d="M118.1 179.1L101 170L118.1 160.9"/>
          <path class="point" d="M142 100L134 94L134 106Z"/><path class="point" d="M142 100L150 106L150 94Z"/><path class="point" d="M142 170L134 164L134 176Z"/><path class="point" d="M142 170L150 176L150 164Z"/>
          <rect class="point" x="166" y="84" width="24" height="102"/><circle class="point" cx="178" cy="206" r="10"/><text class="texte" x="178" y="210.5" font-size="13" text-anchor="middle">2</text>
          <path class="trait" d="M178 84V72"/><rect class="point" x="172" y="56" width="12" height="16"/><circle class="point" cx="178" cy="40" r="10"/><text class="texte" x="178" y="44.5" font-size="13" text-anchor="middle">1</text>
          <circle class="point" cx="214" cy="100" r="11"/><path class="trait" d="M208 90.9L225 100L208 109.1"/>
          <path class="trait" d="M252 100V170"/><path class="point" d="M252 135L258 126L246 126Z"/><path class="point" d="M252 135L246 144L258 144Z"/><circle class="point" cx="274" cy="135" r="10"/><text class="texte" x="274" y="139.5" font-size="13" text-anchor="middle">4</text>
          <path class="trait" d="M308 170V156"/><path class="point" d="M308 148L302 156L314 156Z"/><path class="point" d="M308 148L316 154L316 142Z"/><path class="trait" d="M308 148V143L303 140L313 136L303 132"/><text class="texte" x="322" y="132" font-size="13">A</text>
          <path class="trait" d="M290 170V202"/><circle class="point" cx="290" cy="214" r="12"/><path class="trait" d="M278 214H302"/>
          <path class="trait" d="M332 96L339 100L332 104"/><path class="trait" d="M340 174L333 170L340 166"/>
          <text class="texte-doux" x="4" y="30" font-size="13">Réseau urbain</text>
          <text class="texte-doux" x="356" y="80" font-size="13" text-anchor="end">Vers la piscine</text>
          <text class="texte" x="310" y="218" font-size="13">Vase</text>
          <text class="texte-doux" x="72" y="240" font-size="13" text-anchor="middle">Échangeur</text><path class="trait-doux" d="M72 226V186"/>
        </svg><figcaption>A et B : soupapes de sécurité. Deux vannes d'isolement séparent l'échangeur de la bouteille. Vers la piscine : centrales d'air, radiateurs, eau chaude sanitaire et bassins, avec des vannes de régulation sur chaque départ.</figcaption></figure>`
    },
    {
      titre: 'Document 2. Production d\'eau chaude sanitaire',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 190" role="img" aria-labelledby="gc18-ecs-t gc18-ecs-d">
          <title id="gc18-ecs-t">Production d'eau chaude sanitaire par échangeur</title>
          <desc id="gc18-ecs-d">Côté chauffage, une vanne à trois voies motorisée reçoit l'eau chaude et une partie du retour, puis une pompe alimente l'échangeur. Côté sanitaire, l'eau froide entre en bas et l'eau chaude sort en haut. Une sonde mesure sa température et un régulateur commande la vanne.</desc>
          <path class="trait" d="M10 80H196M196 150H10M70 150V80"/>
          <path class="trait" d="M224 80H350M350 150H224"/>
          <rect class="point" x="196" y="66" width="28" height="98"/><path class="trait" d="M196 164L224 66"/>
          <path class="point" d="M70 80L61 74L61 86Z"/><path class="point" d="M70 80L79 86L79 74Z"/><path class="point" d="M70 80L64 89L76 89Z"/><circle class="point" cx="130" cy="80" r="11"/><path class="trait" d="M124 70.9L141 80L124 89.1"/>
          <path class="pointille" d="M70 74V60M70 42V22H150M230 22H284V74"/>
          <rect class="point" x="61" y="42" width="18" height="18"/><text class="texte" x="70" y="56" font-size="13" text-anchor="middle">M</text>
          <rect class="point" x="150" y="10" width="80" height="24"/><text class="texte" x="190" y="26.5" font-size="13" text-anchor="middle">Régulateur</text>
          <circle class="point" cx="284" cy="80" r="4"/><text class="texte" x="294" y="66" font-size="13">Sonde</text>
          <path class="trait" d="M26 76L33 80L26 84"/><path class="trait" d="M34 154L27 150L34 146"/><path class="trait" d="M66 122L70 115L74 122"/><path class="trait" d="M326 76L333 80L326 84"/><path class="trait" d="M334 154L327 150L334 146"/>
          <text class="texte" x="10" y="102" font-size="13">80 °C</text><text class="texte" x="10" y="172" font-size="13">60 °C</text>
          <text class="texte" x="350" y="102" font-size="13" text-anchor="end">Eau chaude : 60 °C</text><text class="texte" x="350" y="172" font-size="13" text-anchor="end">Eau froide</text>
        </svg><figcaption>M : servomoteur de la vanne à trois voies. Il n'y a pas de ballon de stockage.</figcaption></figure>`
    },
    {
      titre: 'Document 3. Circulateur du réseau de radiateurs',
      html: '<table><thead><tr><th>Point de fonctionnement</th><th>Débit</th><th>Hauteur manométrique</th><th>Départ / retour</th><th>Puissance électrique absorbée</th></tr></thead><tbody><tr><td>1 : nominal</td><td>3 m³/h</td><td>4 m</td><td>60 °C / 40 °C</td><td>60 W</td></tr><tr><td>2 : mi-saison, vitesse variable</td><td>2 m³/h</td><td>0,4 bar</td><td>40 °C / 30 °C</td><td>48 W</td></tr><tr><td>2 bis : mi-saison, vitesse constante</td><td>2 m³/h</td><td>non mesurée</td><td>40 °C / 30 °C</td><td>100 W</td></tr></tbody></table><p>Eau : ρ = 1 000 kg/m³ et c = 4,18 kJ/(kg·K). g = 9,81 m/s². On prendra 1 bar pour 10 m de hauteur d\'eau.</p>'
    },
    {
      titre: 'Document 4. Pompe à chaleur eau/eau de déshumidification',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 352" role="img" aria-labelledby="gc18-pac-t gc18-pac-d">
          <title id="gc18-pac-t">Pompe à chaleur reliée à deux réseaux d'eau</title>
          <desc id="gc18-pac-d">Au centre, quatre composants frigorifiques numérotés de 1 à 4. À gauche, l'échangeur 2 refroidit un réseau avec ballon tampon, vase d'expansion et batterie froide. À droite, l'échangeur 4 chauffe un réseau avec ballon tampon, batterie chaude et réchauffage des bassins.</desc>
          <path class="trait" d="M135 70V40H225V70M225 150V174H135V150"/>
          <rect class="point" x="122" y="70" width="26" height="80"/><path class="trait" d="M122 150L148 70"/><rect class="point" x="212" y="70" width="26" height="80"/><path class="trait" d="M212 150L238 70"/>
          <circle class="point" cx="180" cy="40" r="11"/><path class="trait" d="M174 30.9L191 40L174 49.1"/><path class="point" d="M180 174L171 168L171 180Z"/><path class="point" d="M180 174L189 180L189 168Z"/>
          <circle class="point" cx="180" cy="16" r="10"/><text class="texte" x="180" y="20.5" font-size="13" text-anchor="middle">1</text><circle class="point" cx="108" cy="110" r="10"/><text class="texte" x="108" y="114.5" font-size="13" text-anchor="middle">2</text><circle class="point" cx="180" cy="198" r="10"/><text class="texte" x="180" y="202.5" font-size="13" text-anchor="middle">3</text><circle class="point" cx="252" cy="110" r="10"/><text class="texte" x="252" y="114.5" font-size="13" text-anchor="middle">4</text>
          <path class="trait" d="M146 36L153 40L146 44"/><path class="trait" d="M212 178L205 174L212 170"/>
          <path class="froid" d="M122 84H64M64 136H122"/>
          <path class="froid" d="M56 146V245H50M22 245H14V84H34"/>
          <rect class="point" x="34" y="74" width="30" height="72"/>
          <circle class="point" cx="92" cy="84" r="10"/><path class="trait" d="M86.5 75.7L102 84L86.5 92.3"/>
          <path class="trait" d="M76 84V62"/><circle class="point" cx="76" cy="50" r="12"/><path class="trait" d="M64 50H88"/><text class="texte" x="76" y="28" font-size="13" text-anchor="middle">Vase</text>
          <path class="froid" d="M96 140L89 136L96 132"/><path class="froid" d="M60 186L56 193L52 186"/><path class="froid" d="M10 194L14 187L18 194"/>
          <rect class="point" x="22" y="222" width="28" height="46"/><path class="trait" d="M22 268L50 222"/>
          <path class="chaud" d="M238 84H296M296 136H238"/>
          <path class="chaud" d="M326 84H346V312H338M346 245H338M310 245H304M304 146V312H310"/>
          <rect class="point" x="296" y="74" width="30" height="72"/>
          <circle class="point" cx="270" cy="136" r="10"/><path class="trait" d="M275.5 144.3L260 136L275.5 127.7"/>
          <path class="chaud" d="M266 80L273 84L266 88"/><path class="chaud" d="M350 186L346 193L342 186"/><path class="chaud" d="M300 194L304 187L308 194"/>
          <rect class="point" x="310" y="222" width="28" height="46"/><path class="trait" d="M310 268L338 222"/><rect class="point" x="310" y="290" width="28" height="46"/><path class="trait" d="M310 336L338 290"/>
          <text class="texte" x="68" y="240" font-size="13">Batterie</text><text class="texte" x="68" y="257" font-size="13">froide</text>
          <text class="texte" x="296" y="240" font-size="13" text-anchor="end">Batterie</text><text class="texte" x="296" y="257" font-size="13" text-anchor="end">chaude</text>
          <text class="texte" x="296" y="308" font-size="13" text-anchor="end">Réchauffage</text><text class="texte" x="296" y="325" font-size="13" text-anchor="end">des bassins</text>
          <text class="texte" x="6" y="66" font-size="13">Ballon</text><text class="texte" x="354" y="66" font-size="13" text-anchor="end">Ballon</text>
        </svg><figcaption>Batterie froide et batterie chaude : dans la centrale d'air du hall des bassins. Pompes des circuits d'utilisation non représentées.</figcaption></figure><table><thead><tr><th>Puissance frigorifique</th><th>Puissance calorifique</th><th>Puissance absorbée</th><th>Eau glacée</th><th>Eau chaude</th><th>Charge de R410A</th></tr></thead><tbody><tr><td>76 kW</td><td>100 kW</td><td>25 kW</td><td>5 °C / 11 °C</td><td>45 °C / 37 °C</td><td>9,5 kg</td></tr></tbody></table>`
    },
    {
      titre: 'Document 5. Air du hall des bassins, en dehors de l\'ouverture au public',
      html: '<table><thead><tr><th>État de l\'air</th><th>θ (°C)</th><th>HR (%)</th><th>r (g/kg)</th><th>h (kJ/kg)</th></tr></thead><tbody><tr><td>Hall des bassins, entrée de batterie</td><td>28</td><td>65</td><td>15,5</td><td>67,7</td></tr><tr><td>Sortie de batterie froide</td><td>15</td><td>91</td><td>9,7</td><td>39,6</td></tr></tbody></table><p>Débit d\'air dans la batterie : 7 500 m³/h, volume spécifique 0,874 m³/kg. Eau évaporée par les bassins : 50 kg/h.</p><table><thead><tr><th>Air saturé à</th><th>18 °C</th><th>19 °C</th><th>20 °C</th><th>21 °C</th><th>22 °C</th></tr></thead><tbody><tr><td>Humidité absolue (g/kg)</td><td>12,9</td><td>13,8</td><td>14,7</td><td>15,7</td><td>16,7</td></tr></tbody></table>'
    },
    {
      titre: 'Document 6. Impact du fluide frigorigène sur le climat',
      html: '<p>Le TEWI additionne tous les effets d\'une machine frigorifique sur le climat, en kg équivalent CO₂ :</p>$$\\begin{aligned} TEWI &= PRP \\times f \\times m \\times n \\\\[8pt] &\\quad + PRP \\times m \\times (1 - \\alpha) \\\\[8pt] &\\quad + n \\times E \\times A \\end{aligned}$$<table><thead><tr><th>Grandeur</th><th>Valeur</th></tr></thead><tbody><tr><td>PRP du R410A (règlement européen)</td><td>2 088</td></tr><tr><td>f : fuites, en part de la charge et par an</td><td>0,03</td></tr><tr><td>m : charge de fluide</td><td>9,5 kg</td></tr><tr><td>n : durée d\'utilisation</td><td>20 ans</td></tr><tr><td>α : part du fluide récupérée au démontage</td><td>0,75</td></tr><tr><td>E : électricité consommée</td><td>120 000 kWh par an</td></tr><tr><td>A : émission de l\'électricité</td><td>0,13 kg CO₂ par kWh</td></tr></tbody></table><p>Fréquence des contrôles d\'étanchéité indiquée dans le dossier :</p><table><thead><tr><th>Charge, en tonnes équivalent CO₂</th><th>Sans détecteur fixe</th><th>Avec détecteur fixe</th></tr></thead><tbody><tr><td>De 5 à moins de 50</td><td>Tous les 12 mois</td><td>Tous les 24 mois</td></tr><tr><td>De 50 à moins de 500</td><td>Tous les 6 mois</td><td>Tous les 12 mois</td></tr><tr><td>500 et plus</td><td>Tous les 3 mois</td><td>Tous les 6 mois</td></tr></tbody></table>'
    },
    {
      titre: 'Document 7. Limites de la pompe à chaleur et propriétés de l\'eau glycolée',
      html: '<table><thead><tr><th>Échangeur</th><th>Débit d\'eau minimal</th><th>Débit d\'eau maximal</th><th>Écart de température admis</th></tr></thead><tbody><tr><td>Évaporateur, sortie à 5 °C</td><td>9,5 m³/h</td><td>29,2 m³/h</td><td>de 2,6 à 6 °C</td></tr><tr><td>Condenseur</td><td>8,2 m³/h</td><td>22,3 m³/h</td><td>non précisé</td></tr></tbody></table><table><thead><tr><th>Liquide à 10 °C</th><th>Chaleur massique</th><th>Viscosité cinématique</th></tr></thead><tbody><tr><td>Eau pure</td><td>4,19 kJ/(kg·K)</td><td>1,3 mm²/s</td></tr><tr><td>Eau avec 33 % de glycol</td><td>3,6 kJ/(kg·K)</td><td>3,7 mm²/s</td></tr></tbody></table>'
    },
    {
      titre: 'Document 8. Centrale d\'air des vestiaires et des douches',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 196" role="img" aria-labelledby="gc18-cta-t gc18-cta-d">
          <title id="gc18-cta-t">Centrale double flux tout air neuf</title>
          <desc id="gc18-cta-d">En bas, l'air neuf traverse un registre, deux filtres, un récupérateur à plaques, une batterie chaude et un ventilateur. En haut, l'air repris traverse un filtre, le récupérateur, un ventilateur et un registre.</desc>
          <path class="trait" d="M6 140H354M6 56H354"/>
          <path class="trait" d="M10 136L17 140L10 144"/><path class="trait" d="M342 136L349 140L342 144"/><path class="trait" d="M350 60L343 56L350 52"/><path class="trait" d="M14 60L7 56L14 52"/>
          <path class="trait" d="M30 156L46 124M30 72L46 40"/>
          <rect class="point" x="62" y="120" width="14" height="40"/><path class="trait-doux" d="M62 120L76 130L62 140L76 150L62 160"/><rect class="point" x="90" y="120" width="14" height="40"/><path class="trait-doux" d="M90 120L104 130L90 140L104 150L90 160"/><rect class="point" x="290" y="36" width="14" height="40"/><path class="trait-doux" d="M290 36L304 46L290 56L304 66L290 76"/>
          <rect class="point" x="130" y="30" width="44" height="136"/><path class="trait" d="M130 30L174 166M174 30L130 166"/>
          <rect class="point" x="204" y="118" width="28" height="44"/><path class="trait" d="M204 162L232 118"/>
          <circle class="point" cx="270" cy="140" r="12"/><path class="trait" d="M263.4 130L282 140L263.4 150"/><circle class="point" cx="90" cy="56" r="12"/><path class="trait" d="M96.6 66L78 56L96.6 46"/>
          <circle class="point" cx="312" cy="140" r="4"/><circle class="point" cx="326" cy="56" r="4"/><circle class="point" cx="116" cy="140" r="4"/>
          <circle class="point" cx="38" cy="176" r="10"/><text class="texte" x="38" y="180.5" font-size="13" text-anchor="middle">1</text><circle class="point" cx="69" cy="176" r="10"/><text class="texte" x="69" y="180.5" font-size="13" text-anchor="middle">2</text><circle class="point" cx="97" cy="176" r="10"/><text class="texte" x="97" y="180.5" font-size="13" text-anchor="middle">3</text><circle class="point" cx="152" cy="182" r="10"/><text class="texte" x="152" y="186.5" font-size="13" text-anchor="middle">4</text><circle class="point" cx="218" cy="178" r="10"/><text class="texte" x="218" y="182.5" font-size="13" text-anchor="middle">5</text><circle class="point" cx="270" cy="176" r="10"/><text class="texte" x="270" y="180.5" font-size="13" text-anchor="middle">6</text>
          <circle class="point" cx="297" cy="18" r="10"/><text class="texte" x="297" y="22.5" font-size="13" text-anchor="middle">7</text><circle class="point" cx="90" cy="20" r="10"/><text class="texte" x="90" y="24.5" font-size="13" text-anchor="middle">8</text><circle class="point" cx="38" cy="20" r="10"/><text class="texte" x="38" y="24.5" font-size="13" text-anchor="middle">9</text>
          <text class="texte-doux" x="4" y="112" font-size="13">Air neuf</text><text class="texte-doux" x="356" y="118" font-size="13" text-anchor="end">Soufflage</text>
          <text class="texte-doux" x="356" y="86" font-size="13" text-anchor="end">Reprise</text><text class="texte-doux" x="4" y="90" font-size="13">Rejet</text>
        </svg><figcaption>1 et 9 : registres motorisés. 2, 3 et 7 : filtres avec pressostat différentiel. 4 : récupérateur à plaques avec bipasse motorisé. 5 : batterie chaude avec vanne deux voies motorisée et thermostat antigel. 6 et 8 : ventilateurs avec variateur de vitesse. Points : sondes de température.</figcaption></figure><p>Débit : 5 200 m³/h, tout air neuf. Hiver : air extérieur à −9 °C et 90 % d'humidité relative, soit r = 1,6 g/kg. Récupérateur d'efficacité 70 % : l'air neuf en sort à 15 °C. Soufflage de la centrale : 24 °C. Batteries de zone des douches : 27 °C. Masse volumique de l'air : 1,2 kg/m³.</p>`
    },
    {
      titre: 'Document 9. Alimentation du ventilateur de reprise et sonde de température',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 330" role="img" aria-labelledby="gc18-elec-t gc18-elec-d">
          <title id="gc18-elec-t">Alimentation du ventilateur de reprise</title>
          <desc id="gc18-elec-d">Le réseau 400 V alimente un disjoncteur D2, puis un variateur, un interrupteur de proximité et un moteur de 7,5 kW. Le variateur reçoit un ordre de marche par le contact KA11 et un signal de vitesse 0-10 V.</desc>
          <path class="trait" d="M20 26H200M130 26V44M130 70V96M130 146V170M130 196V230"/>
          <text class="texte-doux" x="20" y="18" font-size="13">Réseau triphasé 400 V</text>
          <path class="trait" d="M130 44v7M130 70v-7L122 50"/><path class="trait" d="M126 40L134 48M134 40L126 48"/><text class="texte" x="140" y="62" font-size="13">D2 : 16 A, courbe C</text>
          <rect class="point" x="80" y="96" width="100" height="50"/><text class="texte" x="130" y="126" font-size="13" text-anchor="middle">Variateur</text>
          <path class="pointille" d="M180 108H204M230 108H300M180 134H300"/>
          <path class="trait" d="M204 108H209L224 100M225 108H230"/><text class="texte" x="217" y="92" font-size="13" text-anchor="middle">KA11</text>
          <text class="texte-doux" x="356" y="92" font-size="13" text-anchor="end">Marche</text><text class="texte-doux" x="356" y="154" font-size="13" text-anchor="end">Vitesse : 0-10 V</text>
          <path class="trait" d="M192 138L185 134L192 130"/>
          <path class="trait" d="M130 170v7M130 196v-7L122 176"/><text class="texte" x="140" y="188" font-size="13">Interrupteur de proximité</text>
          <circle class="point" cx="130" cy="254" r="24"/><text class="texte" x="130" y="252" font-size="13" text-anchor="middle">M</text><text class="texte" x="130" y="267" font-size="13" text-anchor="middle">3 ~</text>
          <text class="texte" x="166" y="250" font-size="13">7,5 kW, 400 V</text><text class="texte" x="166" y="267" font-size="13">cos φ = 0,8</text>
          <text class="texte-doux" x="130" y="306" font-size="13" text-anchor="middle">Ventilateur de reprise</text>
        </svg><figcaption>KA11 est fermé quand le ventilateur de soufflage tourne. Le signal 0-10 V vient du régulateur.</figcaption></figure><p>Sonde de température : étendue de mesure de −20 à +40 °C, signal de sortie 0-10 V proportionnel, alimentation 15 V continu.</p><p>Disjoncteur de courbe C : le déclenchement magnétique, instantané, a lieu entre 5 et 10 fois le calibre.</p>`
    }
  ],
  parties: [
    {
      titre: 'Sous-station et distribution',
      intro: 'La sous-station alimente les centrales d\'air, les radiateurs, l\'eau chaude sanitaire et le réchauffage des bassins.',
      questions: [
        {
          enonce: 'L\'entreprise répond à l\'appel d\'offres du lot CVC. Elle doit remettre un document appelé DPGF.<br/><br/><strong>Donne la signification de DPGF et de CVC, puis explique le rôle de ce document.</strong>',
          points: 0.5,
          correction: [
            '<strong>DPGF</strong> : décomposition du prix global et forfaitaire. <strong>CVC</strong> : chauffage, ventilation et climatisation.',
            'L\'entreprise y détaille son prix, poste par poste, avec les quantités et les prix unitaires. Le maître d\'ouvrage peut ainsi comparer les offres. Le document sert aussi de base pour suivre les paiements pendant les travaux.'
          ]
        },
        {
          enonce: '<strong>Donne le nom et la fonction des éléments repérés 1 à 4 sur le schéma de la sous-station.</strong>',
          documents: [0],
          points: 1,
          correction: [
            '<table><thead><tr><th>Repère</th><th>Nom</th><th>Fonction</th></tr></thead><tbody><tr><td>1</td><td>Purgeur d\'air automatique</td><td>Évacue l\'air qui se rassemble au point haut</td></tr><tr><td>2</td><td>Bouteille de découplage</td><td>Rend le débit du circuit de l\'échangeur indépendant de celui des départs</td></tr><tr><td>3</td><td>Compteur d\'énergie thermique</td><td>Mesure l\'énergie livrée par le réseau urbain, pour la facturation</td></tr><tr><td>4</td><td>Vanne de pression différentielle</td><td>S\'ouvre quand les vannes des départs se ferment, pour garder un débit minimal dans la pompe</td></tr></tbody></table>'
          ]
        },
        {
          enonce: 'Lors d\'une visite, le technicien constate que les vases d\'expansion sont mal gonflés et qu\'une membrane est percée.<br/><br/><strong>Explique ce qui se passe quand l\'eau chauffe, puis quand elle refroidit. Cite deux conséquences pour l\'installation.</strong>',
          documents: [0],
          points: 0.75,
          correction: [
            'Quand l\'eau chauffe, elle se dilate. Les vases ne peuvent plus absorber cette dilatation : la pression monte vite et les soupapes s\'ouvrent. De l\'eau part à l\'égout.',
            'Quand l\'eau refroidit, son volume diminue. Il manque l\'eau qui a été évacuée : la pression chute. De l\'air peut entrer aux points hauts et la sécurité de manque d\'eau peut arrêter l\'installation.',
            'Conséquences : il faut rajouter souvent de l\'eau neuve, qui apporte du calcaire et de l\'oxygène. Elle provoque du tartre, de la corrosion et des boues. L\'air crée aussi du bruit et gêne la circulation dans les radiateurs.'
          ]
        },
        {
          enonce: 'Un collègue propose de supprimer la soupape B pour faire une économie, car la soupape A est déjà présente.<br/><br/><strong>Dis si la soupape B est nécessaire et justifie ta réponse avec le schéma.</strong>',
          documents: [0],
          points: 0.5,
          correction: [
            'Oui, elle est nécessaire. Pour une intervention, on peut fermer les deux vannes d\'isolement entre l\'échangeur et la bouteille.',
            'L\'eau du circuit de l\'échangeur est alors enfermée. Elle n\'a plus accès ni au vase ni à la soupape A. Si le réseau urbain continue à la chauffer, sa pression monte dangereusement. La soupape B protège cette partie du circuit.'
          ]
        },
        {
          enonce: '<strong>Indique le type de production d\'eau chaude sanitaire et le montage de la vanne à trois voies. Donne ensuite les éléments de la chaîne de régulation, avec leur fonction.</strong>',
          documents: [1],
          points: 1,
          correction: [
            'C\'est une production <strong>instantanée</strong> par échangeur à plaques : l\'eau est chauffée au moment du besoin, sans ballon de stockage.',
            'La vanne est montée en <strong>mélange</strong>. Elle a deux entrées, l\'eau à 80 °C et une partie du retour, et une sortie vers l\'échangeur. Le débit dans l\'échangeur est constant et sa température d\'entrée varie.',
            'La sonde mesure la température de l\'eau chaude produite.',
            'Le régulateur compare cette mesure à la consigne de 60 °C et calcule un signal de commande.',
            'Le servomoteur et la vanne forment l\'organe de réglage : ils changent la proportion d\'eau à 80 °C.',
            'Il faut aussi un thermostat de sécurité, indépendant, pour éviter les brûlures en cas de panne.'
          ]
        },
        {
          enonce: 'Le cahier des charges demande une consigne de 60 °C et une bande proportionnelle de 3 °C. La vanne est fermée à 60 °C. La régulation est de type PI.<br/><br/><strong>Trace le graphe de l\'ouverture de la vanne en fonction de la température de l\'eau chaude. Calcule l\'ouverture à 58,5 °C et indique le rôle de l\'action I.</strong>',
          points: 0.75,
          correction: [
            'La bande proportionnelle va de 60 − 3 = 57 °C à 60 °C.',
            `<figure class="al-figure"><svg viewBox="0 0 360 220" role="img" aria-labelledby="gc18-gecs-t gc18-gecs-d">
                <title id="gc18-gecs-t">Ouverture de la vanne en fonction de la température de l'eau chaude</title>
                <desc id="gc18-gecs-d">La vanne est ouverte à 100 % à 57 °C et en dessous. Elle se ferme en ligne droite jusqu'à 0 % à 60 °C.</desc>
                <path class="axe" d="M44 20V176H352"/>
                <path class="axe" d="M87.1 176v4"/>
                <text class="texte-doux" x="87.1" y="194" font-size="13" text-anchor="middle">56</text>
                <path class="axe" d="M130.3 176v4"/>
                <text class="texte-doux" x="130.3" y="194" font-size="13" text-anchor="middle">57</text>
                <path class="axe" d="M173.4 176v4"/>
                <text class="texte-doux" x="173.4" y="194" font-size="13" text-anchor="middle">58</text>
                <path class="axe" d="M216.6 176v4"/>
                <text class="texte-doux" x="216.6" y="194" font-size="13" text-anchor="middle">59</text>
                <path class="axe" d="M259.7 176v4"/>
                <text class="texte-doux" x="259.7" y="194" font-size="13" text-anchor="middle">60</text>
                <path class="axe" d="M302.9 176v4"/>
                <text class="texte-doux" x="302.9" y="194" font-size="13" text-anchor="middle">61</text>
                <path class="axe" d="M44 176h-4"/>
                <text class="texte-doux" x="37" y="180.5" font-size="13" text-anchor="end">0</text>
                <path class="axe" d="M44 109.6h-4"/>
                <text class="texte-doux" x="37" y="114.1" font-size="13" text-anchor="end">50</text>
                <path class="axe" d="M44 43.3h-4"/>
                <text class="texte-doux" x="37" y="47.8" font-size="13" text-anchor="end">100</text>
                <text class="texte-doux" x="4" y="14" font-size="13">Ouverture (%)</text>
                <text class="texte-doux" x="350" y="213" font-size="13" text-anchor="end">Eau chaude sanitaire (°C)</text>
                <path class="pointille" d="M130.3 43.3V176M195 176V109.6H44"/>
                <path class="trait" d="M44 43.3L130.3 43.3L259.7 176L346 176"/>
                <circle class="point" cx="195" cy="109.6" r="4"/>
              </svg><figcaption>Plus l'eau est froide, plus la vanne s'ouvre.</figcaption></figure>`,
            '$$\\begin{aligned} x &= \\dfrac{60 - 58{,}5}{3} \\times 100 \\\\[8pt] x &= 50\\ \\% \\end{aligned}$$À 58,5 °C, l\'action proportionnelle ouvre la vanne à 50 %.',
            'Avec l\'action proportionnelle seule, la température se stabilise un peu en dessous de 60 °C. L\'action intégrale, notée I, corrige cet écart au cours du temps et ramène l\'eau à la consigne.'
          ]
        },
        {
          enonce: '<strong>Pour le point 1, calcule la puissance thermique distribuée aux radiateurs, la puissance hydraulique du circulateur et son rendement.</strong>',
          documents: [2],
          points: 1.25,
          correction: [
            'Débit massique d\'eau : $$\\begin{aligned} q_m &= \\dfrac{3 \\times 1\\,000}{3\\,600} = 0{,}833\\ \\text{kg/s} \\end{aligned}$$',
            'Puissance thermique : $$\\begin{aligned} P_{th} &= q_m \\times c \\times \\Delta\\theta \\\\[8pt] P_{th} &= 0{,}833 \\times 4{,}18 \\times (60 - 40) \\\\[8pt] P_{th} &\\approx 69{,}7\\ \\text{kW} \\end{aligned}$$',
            'Puissance hydraulique : $$\\begin{aligned} P_{hyd} &= q_m \\times g \\times H_m \\\\[8pt] P_{hyd} &= 0{,}833 \\times 9{,}81 \\times 4 \\\\[8pt] P_{hyd} &= 32{,}7\\ \\text{W} \\end{aligned}$$',
            'Rendement : $$\\begin{aligned} \\eta &= \\dfrac{P_{hyd}}{P_a} = \\dfrac{32{,}7}{60} \\\\[8pt] \\eta &= 0{,}545 \\approx 55\\ \\% \\end{aligned}$$',
            'Le circulateur transforme environ 55 % de l\'électricité en puissance hydraulique. Il consomme 60 W pour transporter près de 70 kW de chaleur.'
          ]
        },
        {
          enonce: 'En mi-saison, les vannes des radiateurs se ferment en partie.<br/><br/><strong>Compare les hauteurs manométriques des points 1 et 2 et déduis-en le mode de réglage du circulateur. Calcule la puissance thermique distribuée, puis l\'économie d\'électricité, en pourcentage, par rapport à la vitesse constante.</strong>',
          documents: [2],
          points: 1,
          correction: [
            '$$\\begin{aligned} H_2 &= 0{,}4 \\times 10 = 4\\ \\text{m} \\end{aligned}$$',
            'La hauteur reste égale à 4 m alors que le débit passe de 3 à 2 m³/h. Le circulateur est réglé en <strong>pression différentielle constante</strong> : il réduit sa vitesse quand les vannes se ferment.',
            'Puissance thermique : $$\\begin{aligned} q_m &= \\dfrac{2 \\times 1\\,000}{3\\,600} = 0{,}556\\ \\text{kg/s} \\\\[8pt] P_{th} &= 0{,}556 \\times 4{,}18 \\times (40 - 30) \\\\[8pt] P_{th} &\\approx 23{,}2\\ \\text{kW} \\end{aligned}$$',
            'Économie d\'électricité : $$\\begin{aligned} g &= \\dfrac{100 - 48}{100} = 52\\ \\% \\end{aligned}$$',
            'La chaleur distribuée est la même dans les deux cas, mais la vitesse variable demande 52 % d\'électricité en moins. C\'est la meilleure solution.'
          ]
        }
      ]
    },
    {
      titre: 'Déshumidification par pompe à chaleur',
      intro: 'Quand la piscine est fermée au public, l\'air du hall est recyclé et la batterie froide retire l\'humidité. À l\'ouverture, un débit d\'air neuf plus grand complète la déshumidification.',
      questions: [
        {
          enonce: '<strong>Calcule les trois termes du TEWI et leur total. Conclus sur le poste le plus important et sur l\'intérêt d\'une installation étanche.</strong>',
          documents: [5],
          points: 1,
          correction: [
            'Fuites pendant 20 ans : $$\\begin{aligned} T_1 &= 2\\,088 \\times 0{,}03 \\times 9{,}5 \\times 20 \\\\[8pt] T_1 &\\approx 11\\,902\\ \\text{kg} \\end{aligned}$$',
            'Fluide perdu au démontage : $$\\begin{aligned} T_2 &= 2\\,088 \\times 9{,}5 \\times (1 - 0{,}75) \\\\[8pt] T_2 &= 4\\,959\\ \\text{kg} \\end{aligned}$$',
            'Consommation d\'électricité : $$\\begin{aligned} T_3 &= 20 \\times 120\\,000 \\times 0{,}13 \\\\[8pt] T_3 &= 312\\,000\\ \\text{kg} \\end{aligned}$$',
            '$$\\begin{aligned} TEWI &= 11\\,902 + 4\\,959 + 312\\,000 \\\\[8pt] TEWI &\\approx 328\\,900\\ \\text{kg éq. CO}_2 \\end{aligned}$$',
            'L\'électricité représente 95 % du total. Le premier levier est donc un bon COP.',
            'Les pertes de fluide représentent environ 5 %, soit 16,9 tonnes équivalent CO₂ : il faut les limiter. Une machine qui fuit perd aussi en performance et consomme plus.'
          ]
        },
        {
          enonce: '<strong>Calcule la charge de fluide de la pompe à chaleur en tonnes équivalent CO₂. Déduis-en la fréquence des contrôles d\'étanchéité, sans puis avec un détecteur de fuites fixe.</strong>',
          documents: [5],
          points: 0.75,
          correction: [
            '$$\\begin{aligned} C &= m \\times PRP \\\\[8pt] C &= 9{,}5 \\times 2\\,088 \\\\[8pt] C &= 19\\,836\\ \\text{kg} \\approx 19{,}8\\ \\text{t éq. CO}_2 \\end{aligned}$$',
            'La charge est comprise entre 5 et 50 tonnes équivalent CO₂. Le contrôle est à faire tous les 12 mois sans détecteur fixe, et tous les 24 mois avec un détecteur fixe.'
          ]
        },
        {
          enonce: '<strong>Détermine la température de rosée de l\'air du hall. Explique ce qui se passerait sur les vitrages en hiver sans déshumidification.</strong>',
          documents: [4],
          points: 0.75,
          correction: [
            'L\'air du hall contient 15,5 g/kg. On cherche à quelle température cet air devient saturé.',
            'Le tableau donne 14,7 g/kg à 20 °C et 15,7 g/kg à 21 °C. La température de rosée est donc proche de <strong>20,8 °C</strong>, soit environ 21 °C.',
            'Toute surface plus froide que 21 °C se couvre d\'eau. Les vitrages et les ponts thermiques sont touchés en premier.',
            'Sans déshumidification, l\'humidité monterait encore. La condensation abîmerait le bâtiment : corrosion des structures, moisissures, dégradation des isolants. Les baigneurs seraient aussi dans une ambiance étouffante.'
          ]
        },
        {
          enonce: '<strong>Calcule la puissance de la batterie froide et la quantité d\'eau qu\'elle retire par heure. Vérifie que la pompe à chaleur est suffisante et que l\'humidité est maîtrisée.</strong>',
          documents: [4, 3],
          points: 1.25,
          correction: [
            'Débit massique d\'air sec : $$\\begin{aligned} q_m &= \\dfrac{7\\,500}{3\\,600 \\times 0{,}874} \\\\[8pt] q_m &= 2{,}38\\ \\text{kg/s} \\end{aligned}$$',
            'Puissance de la batterie : $$\\begin{aligned} P &= q_m \\times \\Delta h \\\\[8pt] P &= 2{,}38 \\times (67{,}7 - 39{,}6) \\\\[8pt] P &= 66{,}9\\ \\text{kW} \\end{aligned}$$',
            'Eau retirée : $$\\begin{aligned} m_e &= q_m \\times \\Delta r \\times 3\\,600 \\\\[8pt] m_e &= 2{,}38 \\times \\dfrac{15{,}5 - 9{,}7}{1\\,000} \\\\[8pt] &\\quad \\times 3\\,600 \\\\[8pt] m_e &\\approx 49{,}7\\ \\text{kg/h} \\end{aligned}$$',
            'La pompe à chaleur fournit 76 kW de froid, ce qui est supérieur à 66,9 kW : elle est suffisante, avec une marge d\'environ 14 %.',
            'La batterie retire environ 50 kg/h, autant que l\'eau évaporée par les bassins : l\'humidité du hall reste stable.'
          ]
        },
        {
          enonce: '<strong>Donne le nom des composants 1 à 4 et leur rôle. Indique ensuite lequel des deux réseaux d\'eau est le réseau d\'eau glacée.</strong>',
          documents: [3],
          points: 0.75,
          correction: [
            '<table><thead><tr><th>Repère</th><th>Composant</th><th>Rôle</th></tr></thead><tbody><tr><td>1</td><td>Compresseur</td><td>Aspire le gaz à basse pression et le refoule à haute pression</td></tr><tr><td>2</td><td>Évaporateur</td><td>Le fluide s\'évapore et prend de la chaleur à l\'eau glacée</td></tr><tr><td>3</td><td>Détendeur</td><td>Fait chuter la pression du liquide et règle le débit de fluide</td></tr><tr><td>4</td><td>Condenseur</td><td>Le fluide se condense et donne de la chaleur à l\'eau chaude</td></tr></tbody></table>',
            'Le réseau de gauche, relié à l\'évaporateur, est le réseau d\'eau glacée. Il alimente la batterie froide. Le réseau de droite, relié au condenseur, est le réseau d\'eau chaude.'
          ]
        },
        {
          enonce: '<strong>Explique pourquoi une pompe à chaleur eau/eau est particulièrement intéressante dans une piscine.</strong>',
          documents: [3],
          points: 0.5,
          correction: [
            'Une piscine a besoin en même temps de froid, pour déshumidifier l\'air, et de chaleur, pour chauffer l\'air neuf et les bassins.',
            'La pompe à chaleur utilise les deux côtés du cycle. Pour 25 kW d\'électricité, elle fournit 76 kW de froid et 100 kW de chaleur. Le COP en chauffage vaut 4 et les 76 kW de froid sont fournis en plus.',
            'La chaleur retirée à l\'air humide est récupérée au lieu d\'être rejetée dehors. La chaleur achetée au réseau urbain diminue.'
          ]
        },
        {
          enonce: '<strong>Explique le rôle du ballon tampon du réseau d\'eau glacée. Explique ensuite le rôle du vase d\'expansion de ce réseau et pourquoi il doit être calorifugé.</strong>',
          documents: [3],
          points: 1,
          correction: [
            'Ballon tampon : il augmente le volume d\'eau du circuit. Quand la demande de froid est faible, la température de l\'eau varie plus lentement. Les compresseurs ne démarrent et ne s\'arrêtent pas trop souvent, ce qui les protège.',
            'Pour choisir son volume, on part de la durée minimale de fonctionnement demandée par le fabricant, de la puissance du plus petit étage et de la variation de température acceptée sur l\'eau. On retire ensuite le volume d\'eau déjà contenu dans les tuyaux.',
            'Vase : le volume de l\'eau change avec la température, par exemple entre l\'arrêt à température ambiante et le fonctionnement à 5 °C. Le vase absorbe ces variations et maintient la pression.',
            'Calorifuge : la paroi du vase peut être plus froide que la température de rosée du local. Sans isolant étanche à la vapeur, l\'eau se condenserait dessus et provoquerait de la corrosion et des écoulements.'
          ]
        },
        {
          enonce: '<strong>Vérifie que l\'écart de température et le débit d\'eau sont acceptables à l\'évaporateur, puis au condenseur pour le débit.</strong> Prends $c = 4{,}18\\ \\text{kJ/(kg·K)}$ et $\\rho = 1\\,000\\ \\text{kg/m³}$.',
          documents: [3, 6],
          points: 1,
          correction: [
            'Écart à l\'évaporateur : 11 − 5 = 6 °C. Il est égal au maximum admis pour une sortie à 5 °C. Le choix est acceptable, mais sans marge.',
            'Débit à l\'évaporateur : $$\\begin{aligned} q_m &= \\dfrac{P_0}{c \\times \\Delta\\theta} = \\dfrac{76}{4{,}18 \\times 6} \\\\[8pt] q_m &= 3{,}03\\ \\text{kg/s} \\\\[8pt] q_v &= \\dfrac{3{,}03 \\times 3\\,600}{1\\,000} = 10{,}9\\ \\text{m³/h} \\end{aligned}$$',
            '10,9 m³/h est compris entre 9,5 et 29,2 m³/h : le débit convient.',
            'Débit au condenseur : $$\\begin{aligned} q_m &= \\dfrac{100}{4{,}18 \\times (45 - 37)} \\\\[8pt] q_m &= 2{,}99\\ \\text{kg/s} \\\\[8pt] q_v &= 10{,}8\\ \\text{m³/h} \\end{aligned}$$',
            '10,8 m³/h est compris entre 8,2 et 22,3 m³/h : le débit convient aussi.'
          ]
        },
        {
          enonce: 'Le bureau d\'études a choisi de ne pas mettre de glycol dans l\'eau glacée. Tous les tuyaux sont à l\'intérieur du bâtiment.<br/><br/><strong>Donne deux avantages de ce choix en t\'appuyant sur le document.</strong>',
          documents: [6],
          points: 0.5,
          correction: [
            'L\'eau pure transporte mieux la chaleur : sa chaleur massique est de 4,19 contre 3,6 kJ/(kg·K). À puissance égale, le débit nécessaire est plus faible.',
            'L\'eau pure est environ trois fois moins visqueuse : 1,3 contre 3,7 mm²/s. Les pertes de charge sont plus faibles, donc la pompe consomme moins. L\'échange de chaleur est aussi meilleur.',
            'Il n\'y a pas non plus de produit à acheter, à contrôler ni à récupérer.'
          ]
        },
        {
          enonce: 'La pompe à chaleur a deux compresseurs identiques, commandés en cascade : 100 %, 50 % ou 0 % de la puissance.<br/><br/><strong>Explique le principe de cette régulation, puis propose une autre solution.</strong>',
          points: 0.5,
          correction: [
            'Le régulateur mesure la température de l\'eau. Si la demande est forte, les deux compresseurs tournent. Quand la température approche de la consigne, un compresseur s\'arrête, puis le second. Chaque compresseur fonctionne en tout ou rien.',
            'Autre solution : un compresseur à vitesse variable, piloté par un variateur de fréquence. Sa puissance suit la demande de façon continue. La température de l\'eau est plus stable et il y a moins de démarrages.'
          ]
        }
      ]
    },
    {
      titre: 'Centrale d\'air des vestiaires',
      intro: 'La centrale fonctionne en tout air neuf. Elle souffle un air neutre à 24 °C, que des batteries de zone réchauffent à 27 °C dans les douches.',
      questions: [
        {
          enonce: '<strong>Trace l\'évolution de l\'air neuf en hiver, de l\'extérieur jusqu\'aux douches, dans un repère (température, humidité absolue). Indique l\'appareil traversé à chaque étape.</strong>',
          documents: [7],
          points: 0.75,
          correction: [
            'Le récupérateur à plaques et les batteries chaudes ne changent pas la quantité d\'eau contenue dans l\'air. L\'humidité absolue reste donc égale à 1,6 g/kg.',
            `<figure class="al-figure"><svg viewBox="0 0 360 240" role="img" aria-labelledby="gc18-gair-t gc18-gair-d">
                <title id="gc18-gair-t">Évolution de l'air neuf dans la centrale des vestiaires</title>
                <desc id="gc18-gair-d">L'air neuf passe de −9 °C à 15 °C dans le récupérateur, à 24 °C dans la batterie chaude, puis à 27 °C dans la batterie de zone. Son humidité absolue reste à 1,6 g/kg.</desc>
                <path class="axe" d="M44 20V196H352"/>
                <path class="axe" d="M65.6 196v4"/>
                <text class="texte-doux" x="65.6" y="214" font-size="13" text-anchor="middle">−9</text>
                <path class="axe" d="M130.3 196v4"/>
                <text class="texte-doux" x="130.3" y="214" font-size="13" text-anchor="middle">0</text>
                <path class="axe" d="M238.1 196v4"/>
                <text class="texte-doux" x="238.1" y="214" font-size="13" text-anchor="middle">15</text>
                <path class="axe" d="M302.9 196v4"/>
                <text class="texte-doux" x="302.9" y="214" font-size="13" text-anchor="middle">24</text>
                <path class="axe" d="M44 196h-4"/>
                <text class="texte-doux" x="37" y="200.5" font-size="13" text-anchor="end">0</text>
                <path class="axe" d="M44 151.7h-4"/>
                <text class="texte-doux" x="37" y="156.2" font-size="13" text-anchor="end">1,6</text>
                <path class="axe" d="M44 113h-4"/>
                <text class="texte-doux" x="37" y="117.5" font-size="13" text-anchor="end">3</text>
                <path class="axe" d="M44 85.3h-4"/>
                <text class="texte-doux" x="37" y="89.8" font-size="13" text-anchor="end">4</text>
                <path class="axe" d="M44 57.7h-4"/>
                <text class="texte-doux" x="37" y="62.2" font-size="13" text-anchor="end">5</text>
                <path class="axe" d="M44 30h-4"/>
                <text class="texte-doux" x="37" y="34.5" font-size="13" text-anchor="end">6</text>
                <text class="texte-doux" x="4" y="14" font-size="13">r (g/kg air sec)</text>
                <text class="texte-doux" x="350" y="233" font-size="13" text-anchor="end">Température (°C)</text>
                <path class="pointille" d="M44 159.2L58.4 151.7L72.8 143.2L87.1 133.2L101.5 121.3L115.9 107.7L130.3 91.7L144.7 75.4L159 56.8L173.4 35.8"/>
                <path class="froid" d="M65.6 151.7L238.1 151.7"/>
                <path class="chaud" d="M238.1 151.7L324.4 151.7"/>
                <circle class="point" cx="65.6" cy="151.7" r="4"/>
                <circle class="point" cx="238.1" cy="151.7" r="4"/>
                <circle class="point" cx="302.9" cy="151.7" r="4"/>
                <circle class="point" cx="324.4" cy="151.7" r="4"/>
                <text class="texte" x="151.9" y="169.7" font-size="13" text-anchor="middle">Récupérateur</text>
                <text class="texte" x="270.5" y="141.7" font-size="13" text-anchor="middle">Batterie</text>
                <text class="texte" x="320.8" y="169.7" font-size="13" text-anchor="middle">Zone</text>
                <text class="texte-doux" x="180.6" y="41.1" font-size="13">Saturation</text>
              </svg><figcaption>Toutes les évolutions sont horizontales. Les points sont à −9, 15, 24 et 27 °C.</figcaption></figure>`,
            'De −9 à 15 °C : récupérateur à plaques. De 15 à 24 °C : batterie chaude de la centrale. De 24 à 27 °C : batterie de zone des douches.'
          ]
        },
        {
          enonce: 'Le dossier final indique une batterie chaude de 15 kW.<br/><br/><strong>Vérifie cette valeur par le calcul.</strong> Aide : pour un chauffage sans apport d\'eau, $\\Delta h \\approx 1{,}01 \\times \\Delta\\theta$.',
          documents: [7],
          points: 0.5,
          correction: [
            '$$\\begin{aligned} q_m &= \\dfrac{1{,}2 \\times 5\\,200}{3\\,600} = 1{,}73\\ \\text{kg/s} \\\\[8pt] P &= q_m \\times \\Delta h \\\\[8pt] P &= 1{,}73 \\times 1{,}01 \\times (24 - 15) \\\\[8pt] P &= 15{,}7\\ \\text{kW} \\end{aligned}$$',
            'L\'écart avec 15 kW est d\'environ 5 % : l\'ordre de grandeur est correct. La batterie est toutefois sans marge. Il faut vérifier que l\'air sort bien à 15 °C du récupérateur.'
          ]
        },
        {
          enonce: 'Tu cherches la notice de mise en service de la centrale d\'air.<br/><br/><strong>Dis si tu la trouveras dans le DCE ou dans le DOE, et justifie.</strong>',
          points: 0.5,
          correction: [
            'Dans le <strong>DOE</strong>, le dossier des ouvrages exécutés. Il est remis à la fin des travaux et contient les notices, les plans et les réglages du matériel réellement installé.',
            'Le DCE, dossier de consultation des entreprises, est écrit avant les travaux. Il décrit ce qui est demandé, alors que le modèle précis de la centrale n\'est pas encore choisi.'
          ]
        },
        {
          enonce: '<strong>Établis le tableau des entrées et des sorties du régulateur pour cette centrale : entrées analogiques, entrées tout ou rien, sorties analogiques et sorties tout ou rien.</strong> On ne compte pas les retours de marche et de défaut des ventilateurs. Chaque ventilateur démarre par un contact extérieur au régulateur.',
          documents: [7],
          points: 1,
          correction: [
            '<table><thead><tr><th>Voie</th><th>Nombre</th><th>Points</th></tr></thead><tbody><tr><td>Entrées analogiques</td><td>3</td><td>Températures d\'air neuf, de soufflage et de reprise</td></tr><tr><td>Entrées tout ou rien</td><td>4</td><td>Trois pressostats de filtre, un thermostat antigel</td></tr><tr><td>Sorties analogiques</td><td>3</td><td>Vanne deux voies, variateur de soufflage, variateur de reprise</td></tr><tr><td>Sorties tout ou rien</td><td>3</td><td>Registre d\'air neuf, registre de rejet, bipasse du récupérateur</td></tr></tbody></table>',
            'Le régulateur doit donc avoir au moins 13 voies.'
          ]
        },
        {
          enonce: 'La vanne de la batterie chaude reçoit un signal 0-10 V. La consigne est de 24 °C et la bande proportionnelle de 5 °C. Le signal est nul à la consigne.<br/><br/><strong>Trace le graphe du signal en fonction de la température de soufflage.</strong>',
          documents: [7],
          points: 0.5,
          correction: [
            'La vanne est grande ouverte à 24 − 5 = 19 °C et fermée à 24 °C.',
            `<figure class="al-figure"><svg viewBox="0 0 360 220" role="img" aria-labelledby="gc18-gv2-t gc18-gv2-d">
                <title id="gc18-gv2-t">Signal de commande de la vanne de la batterie chaude</title>
                <desc id="gc18-gv2-d">Le signal vaut 10 V jusqu'à 19 °C, puis diminue en ligne droite jusqu'à 0 V à 24 °C.</desc>
                <path class="axe" d="M44 20V176H352"/>
                <path class="axe" d="M44 176v4"/>
                <text class="texte-doux" x="44" y="194" font-size="13" text-anchor="middle">16</text>
                <path class="axe" d="M126.4 176v4"/>
                <text class="texte-doux" x="126.4" y="194" font-size="13" text-anchor="middle">19</text>
                <path class="axe" d="M208.7 176v4"/>
                <text class="texte-doux" x="208.7" y="194" font-size="13" text-anchor="middle">22</text>
                <path class="axe" d="M263.6 176v4"/>
                <text class="texte-doux" x="263.6" y="194" font-size="13" text-anchor="middle">24</text>
                <path class="axe" d="M318.5 176v4"/>
                <text class="texte-doux" x="318.5" y="194" font-size="13" text-anchor="middle">26</text>
                <path class="axe" d="M44 176h-4"/>
                <text class="texte-doux" x="37" y="180.5" font-size="13" text-anchor="end">0</text>
                <path class="axe" d="M44 109.6h-4"/>
                <text class="texte-doux" x="37" y="114.1" font-size="13" text-anchor="end">5</text>
                <path class="axe" d="M44 43.3h-4"/>
                <text class="texte-doux" x="37" y="47.8" font-size="13" text-anchor="end">10</text>
                <text class="texte-doux" x="4" y="14" font-size="13">Signal (V)</text>
                <text class="texte-doux" x="350" y="213" font-size="13" text-anchor="end">Température de soufflage (°C)</text>
                <path class="pointille" d="M126.4 43.3V176"/>
                <path class="trait" d="M44 43.3L126.4 43.3L263.6 176L346 176"/>
              </svg><figcaption>Exemple : à 21,5 °C, le signal vaut 5 V.</figcaption></figure>`
          ]
        },
        {
          enonce: 'La supervision classe les points en quatre catégories : télémesure, télécommande, téléalarme et téléréglage.<br/><br/><strong>Donne un exemple pris sur cette centrale pour chaque catégorie.</strong>',
          documents: [7],
          points: 0.5,
          correction: [
            '<table><thead><tr><th>Catégorie</th><th>Exemple</th><th>Voie</th></tr></thead><tbody><tr><td>Télémesure</td><td>Température de soufflage</td><td>Entrée analogique</td></tr><tr><td>Télécommande</td><td>Ouverture du registre d\'air neuf</td><td>Sortie tout ou rien</td></tr><tr><td>Téléalarme</td><td>Filtre encrassé ou antigel</td><td>Entrée tout ou rien</td></tr><tr><td>Téléréglage</td><td>Vitesse du ventilateur ou position de la vanne</td><td>Sortie analogique</td></tr></tbody></table>'
          ]
        },
        {
          enonce: '<strong>Liste les conditions nécessaires pour que le ventilateur de reprise tourne.</strong>',
          documents: [8],
          points: 0.5,
          correction: [
            'Le disjoncteur D2 est fermé : le variateur est alimenté.',
            'Le contact KA11 est fermé : le ventilateur de soufflage tourne déjà et le variateur reçoit l\'ordre de marche.',
            'L\'interrupteur de proximité est fermé. Le technicien l\'ouvre et le verrouille pendant une intervention.',
            'Le signal 0-10 V n\'est pas nul : il fixe la vitesse du moteur.'
          ]
        },
        {
          enonce: '<strong>Calcule la tension envoyée par la sonde quand l\'air est à 24 °C. Donne ensuite un intérêt d\'un signal 0-10 V pour le régulateur.</strong>',
          documents: [8],
          points: 0.5,
          correction: [
            '$$\\begin{aligned} U &= 10 \\times \\dfrac{24 - (-20)}{40 - (-20)} \\\\[8pt] U &= 10 \\times \\dfrac{44}{60} = 7{,}3\\ \\text{V} \\end{aligned}$$',
            'Le signal 0-10 V est un signal standard : il est proportionnel à la température et compatible avec les entrées analogiques de la plupart des régulateurs.'
          ]
        },
        {
          enonce: '<strong>Vérifie que le disjoncteur D2 convient au moteur du ventilateur de reprise : calibre et courbe.</strong> On considère que 7,5 kW est la puissance électrique absorbée.',
          documents: [8],
          points: 0.5,
          correction: [
            '$$\\begin{aligned} I &= \\dfrac{P}{\\sqrt{3} \\times U \\times \\cos\\varphi} \\\\[8pt] I &= \\dfrac{7\\,500}{\\sqrt{3} \\times 400 \\times 0{,}8} \\\\[8pt] I &= 13{,}5\\ \\text{A} \\end{aligned}$$',
            'Calibre : 16 A est supérieur à 13,5 A. Le disjoncteur ne déclenche pas en fonctionnement normal.',
            'Courbe C : le déclenchement magnétique a lieu entre 80 et 160 A. Le variateur démarre le moteur progressivement, donc le courant de démarrage reste bien plus faible. La courbe C convient.'
          ]
        }
      ]
    }
  ]
});
