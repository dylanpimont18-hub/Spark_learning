/* =========================================================
   Spark Learning – data/sujets/gc-sujet-2021.js
   Sujet d'entraînement de génie climatique : un magasin de meubles
   ========================================================= */

window.SUJETS.push({
  id: 'gc-sujet-2021',
  subject: 'fed',
  title: 'Magasin de meubles',
  resume: 'Chaufferie bois, commande des pompes, ballon tampon, boucle d\'eau, soufflage d\'été, solaire et photovoltaïque dans un grand magasin.',
  source: 'D\'après le sujet de BTS FED, session 2021',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées. Ce sujet suit les règles en vigueur à l\'époque de la session.',
  presentation: 'Un magasin de meubles s\'étend sur deux niveaux et 28 000 m², dont 20 000 m² de vente. Il est situé dans l\'est de la France.<br/><br/>La chaleur est produite par deux chaudières à plaquettes de bois de 500 kW chacune et par une pompe à chaleur (PAC) réversible air/eau posée en toiture. La même PAC produit l\'eau glacée en été, avec l\'aide d\'un groupe froid de 503 kW. Un ballon tampon de 3 000 L sépare la PAC du réseau.<br/><br/>Les zones de vente sont traitées par des centrales de traitement d\'air (CTA) double flux. Le chauffage des autres locaux est assuré par des radiateurs et des aérothermes. Les bureaux, le restaurant et les salles de réunion ont leurs propres pompes à chaleur, raccordées à une boucle d\'eau. L\'eau chaude sanitaire est chauffée par le soleil et l\'électricité. Le toit porte des panneaux photovoltaïques.<br/><br/>Les cinq parties sont indépendantes.',
  documents: [
    {
      titre: 'Document 1. Régimes de température et saisons',
      html: '<table><tr><th>Circuit</th><th>Période</th><th>Départ / retour</th></tr><tr><td>Chaudières bois : CTA, aérothermes, radiateurs</td><td>Chauffage</td><td>80 / 60 °C</td></tr><tr><td>PAC vers CTA</td><td>Chauffage</td><td>50 / 40 °C</td></tr><tr><td>PAC vers CTA</td><td>Été</td><td>7 / 12 °C</td></tr></table><p>Les chaudières bois fonctionnent quand la température extérieure est inférieure ou égale à 5 °C, en général de mi-novembre à mi-mars. Elles assurent alors seules tout le chauffage. Au-dessus de 5 °C, la PAC prend le relais. En été, les radiateurs et les aérothermes sont à l\'arrêt.</p>'
    },
    {
      titre: 'Document 2. Une chaudière bois et sa vanne trois voies',
      html: `<svg viewBox="0 0 360 230" role="img" aria-labelledby="gcs21-1t gcs21-1d">
<title id="gcs21-1t">Chaudière bois et sa vanne trois voies</title>
<desc id="gcs21-1d">La chaudière envoie son eau chaude vers une vanne trois voies placée sur le départ. Une voie va vers la bouteille de découplage, l'autre descend par un bipasse vers le retour. La sonde et la pompe sont sur le retour, entre le bipasse et la chaudière.</desc>
<rect class="trait" x="14" y="50" width="74" height="130"/>
<text class="texte" x="51" y="110" font-size="13" text-anchor="middle">Chaudière</text>
<text class="texte" x="51" y="128" font-size="13" text-anchor="middle">bois</text>
<path class="chaud" d="M88 70H190M210 70H298"/>
<path class="trait" d="M200 70L190 64V76ZM200 70L210 64V76ZM200 70L194 80H206Z"/>
<path class="chaud" d="M200 80V160"/>
<circle class="point" cx="200" cy="160" r="4"/>
<path class="froid" d="M298 160H172M152 160H88"/>
<circle class="trait" cx="162" cy="160" r="10"/><path class="trait" d="M167 151.3L152 160L167 168.7"/>
<circle class="trait" cx="120" cy="190" r="11"/>
<text class="texte" x="120" y="195" font-size="13" text-anchor="middle">θ</text>
<path class="trait-doux" d="M120 160V179"/>
<rect class="trait" x="298" y="50" width="24" height="130"/>
<path class="trait" d="M322 70H350M322 160H350"/>
<path class="chaud" d="M133 66L140 70L133 74"/>
<path class="chaud" d="M255 66L262 70L255 74"/>
<path class="chaud" d="M196 117L200 124L204 117"/>
<path class="froid" d="M253 156L246 160L253 164"/>
<text class="texte" x="200" y="48" font-size="13" text-anchor="middle">V3V</text>
<text class="texte" x="100" y="60" font-size="13">départ 80 °C</text>
<text class="texte" x="208" y="128" font-size="13">bipasse</text>
<text class="texte" x="162" y="186" font-size="13">pompe</text>
<text class="texte" x="216" y="178" font-size="13">retour 60 °C</text>
<text class="texte" x="350" y="28" font-size="13" text-anchor="end">bouteille de découplage</text>
<path class="trait-doux" d="M310 32V50"/>
</svg><p>La vanne trois voies (V3V) est motorisée. L'eau qui rentre dans la chaudière doit être à 70 °C au moins. Le régulateur de la chaudière compare la mesure de la sonde θ à cette consigne.</p>`
    },
    {
      titre: 'Document 3. Démarrage à froid de la chaudière bois',
      html: `<svg viewBox="0 0 360 210" role="img" aria-labelledby="gcs21-2t gcs21-2d">
<title id="gcs21-2t">Puissance de la chaudière au démarrage</title>
<desc id="gcs21-2d">La puissance disponible vaut 25 % jusqu'à 2 heures, 50 % de 2 à 8 heures, puis 100 % après 8 heures.</desc>
<path class="axe" d="M50 20V170H350"/>
<path class="axe" d="M50 170v4"/>
<text class="texte-doux" x="50" y="189" font-size="13" text-anchor="middle">0</text>
<path class="axe" d="M106 170v4"/>
<text class="texte-doux" x="106" y="189" font-size="13" text-anchor="middle">2</text>
<path class="axe" d="M162 170v4"/>
<text class="texte-doux" x="162" y="189" font-size="13" text-anchor="middle">4</text>
<path class="axe" d="M218 170v4"/>
<text class="texte-doux" x="218" y="189" font-size="13" text-anchor="middle">6</text>
<path class="axe" d="M274 170v4"/>
<text class="texte-doux" x="274" y="189" font-size="13" text-anchor="middle">8</text>
<path class="axe" d="M330 170v4"/>
<text class="texte-doux" x="330" y="189" font-size="13" text-anchor="middle">10</text>
<path class="pointille" d="M50 137.5H330"/>
<text class="texte-doux" x="44" y="142" font-size="13" text-anchor="end">25</text>
<path class="pointille" d="M50 105H330"/>
<text class="texte-doux" x="44" y="109.5" font-size="13" text-anchor="end">50</text>
<path class="pointille" d="M50 40H330"/>
<text class="texte-doux" x="44" y="44.5" font-size="13" text-anchor="end">100</text>
<path class="chaud" d="M50 137.5H106V105H274V40H330"/>
<text class="texte-doux" x="58" y="22" font-size="13">puissance disponible (%)</text>
<text class="texte-doux" x="350" y="206" font-size="13" text-anchor="end">temps depuis l'allumage (h)</text>
</svg>`
    },
    {
      titre: 'Document 4. Commande des deux pompes d\'une chaudière',
      html: `<svg viewBox="0 0 360 330" role="img" aria-labelledby="gcs21-3t gcs21-3d">
<title id="gcs21-3t">Commande des deux pompes en 24 V</title>
<desc id="gcs21-3d">Le contact KAU alimente deux branches. Chaque branche comporte un contact du commutateur SA2 en manuel, en parallèle avec la position automatique suivie du relais KAT, puis un contact fermé au repos du contacteur de l'autre pompe, le contact du disjoncteur moteur et la bobine du contacteur.</desc>
<path class="trait" d="M30 14V24M30 52V66H312"/>
<path class="trait" d="M30 48L21 29M30 28V24M30 48V52"/>
<text class="texte" x="42" y="20" font-size="13">24 V</text>
<text class="texte" x="42" y="43" font-size="13">KAU</text>
<circle class="point" cx="60" cy="66" r="3"/>
<path class="trait" d="M60 66V81M60 109V190M142 66V81M142 109V121M142 149V166H60"/>
<path class="trait" d="M60 105L51 86M60 85V81M60 105V109"/>
<path class="trait" d="M142 105L133 86M142 85V81M142 105V109"/>
<path class="trait" d="M142 145L133 126M142 125V121M142 145V149"/>
<circle class="point" cx="60" cy="166" r="3"/>
<text class="texte" x="68" y="99" font-size="13">MANU P1</text>
<text class="texte" x="150" y="99" font-size="13">AUTO</text>
<text class="texte" x="150" y="139" font-size="13">KAT1</text>
<path class="trait" d="M60 214L67 191M60 190V195H69M60 214V218"/>
<text class="texte" x="76" y="208" font-size="13">KM3</text>
<path class="trait" d="M60 218V230"/>
<path class="trait" d="M60 254L51 235M60 234V230M60 254V258"/>
<text class="texte" x="76" y="248" font-size="13">D2</text>
<path class="trait" d="M60 258V268M60 290V306"/>
<rect class="trait" x="44" y="268" width="32" height="22"/>
<text class="texte" x="84" y="284" font-size="13">KM2</text>
<circle class="point" cx="230" cy="66" r="3"/>
<path class="trait" d="M230 66V81M230 109V190M312 66V81M312 109V121M312 149V166H230"/>
<path class="trait" d="M230 105L221 86M230 85V81M230 105V109"/>
<path class="trait" d="M312 105L303 86M312 85V81M312 105V109"/>
<path class="trait" d="M312 145L303 126M312 125V121M312 145V149"/>
<circle class="point" cx="230" cy="166" r="3"/>
<text class="texte" x="238" y="99" font-size="13">MANU P2</text>
<text class="texte" x="320" y="99" font-size="13">AUTO</text>
<text class="texte" x="320" y="139" font-size="13">KAT2</text>
<path class="trait" d="M230 214L237 191M230 190V195H239M230 214V218"/>
<text class="texte" x="246" y="208" font-size="13">KM2</text>
<path class="trait" d="M230 218V230"/>
<path class="trait" d="M230 254L221 235M230 234V230M230 254V258"/>
<text class="texte" x="246" y="248" font-size="13">D3</text>
<path class="trait" d="M230 258V268M230 290V306"/>
<rect class="trait" x="214" y="268" width="32" height="22"/>
<text class="texte" x="254" y="284" font-size="13">KM3</text>
<path class="trait" d="M30 306H312"/>
<text class="texte" x="320" y="311" font-size="13">0 V</text>
</svg><p>Les deux pompes d'une chaudière sont montées en parallèle : l'une travaille, l'autre est en secours. Schéma représenté hors tension.</p><ul><li>KAU : contact du relais d'arrêt d'urgence, fermé quand aucun arrêt d'urgence n'est enfoncé.</li><li>SA2 : commutateur à trois positions, MANU P1, AUTO, MANU P2.</li><li>KAT1, KAT2 : contacts des relais commandés par l'automate.</li><li>D2, D3 : contacts des disjoncteurs moteurs, fermés quand le disjoncteur est enclenché.</li><li>KM2, KM3 : contacteurs des pompes 1 et 2.</li></ul>`
    },
    {
      titre: 'Document 5. Liaisons entre la chaufferie et l\'automate',
      html: '<table><tr><th>Repère</th><th>Liaison</th></tr><tr><td>a</td><td>Sonde de température, départ chaudière 1</td></tr><tr><td>b</td><td>Sonde de température, retour chaudière 1</td></tr><tr><td>c</td><td>Sonde de température, départ chaudière 2</td></tr><tr><td>d</td><td>Sonde de température, retour chaudière 2</td></tr><tr><td>e</td><td>Ordre de marche de la chaudière 1</td></tr><tr><td>f</td><td>Ordre de marche de la chaudière 2</td></tr><tr><td>g</td><td>Ordre de marche de la pompe du désemboueur</td></tr></table>'
    },
    {
      titre: 'Document 6. Le ballon tampon',
      html: `<svg viewBox="0 0 360 290" role="img" aria-labelledby="gcs21-4t gcs21-4d">
<title id="gcs21-4t">Ballon tampon et ses huit vannes</title>
<desc id="gcs21-4d">De chaque côté du ballon, quatre vannes relient les deux tuyauteries au haut ou au bas du ballon. Les vannes 1, 2, 5 et 6 donnent sur le haut, les vannes 3, 4, 7 et 8 sur le bas.</desc>
<rect class="trait" x="135" y="46" width="90" height="202"/>
<text class="texte-doux" x="180" y="66" font-size="13" text-anchor="middle">haut</text>
<text class="texte" x="180" y="140" font-size="13" text-anchor="middle">Ballon</text>
<text class="texte" x="180" y="158" font-size="13" text-anchor="middle">3 000 L</text>
<text class="texte-doux" x="180" y="240" font-size="13" text-anchor="middle">bas</text>
<path class="trait" d="M80 196V32H8M50 98V262H8M280 196V32H352M310 98V262H352"/>
<circle class="point" cx="80" cy="66" r="3"/>
<circle class="point" cx="50" cy="228" r="3"/>
<circle class="point" cx="280" cy="66" r="3"/>
<circle class="point" cx="310" cy="228" r="3"/>
<path class="trait" d="M15 28L8 32L15 36"/>
<path class="trait" d="M29 258L36 262L29 266"/>
<path class="trait" d="M307 28L300 32L307 36"/>
<path class="trait" d="M345 258L352 262L345 266"/>
<text class="texte" x="4" y="20" font-size="13">retour PAC</text>
<text class="texte" x="4" y="281" font-size="13">départ PAC</text>
<text class="texte" x="356" y="20" font-size="13" text-anchor="end">retour réseau</text>
<text class="texte" x="356" y="281" font-size="13" text-anchor="end">départ réseau</text>
<path class="trait" d="M80 66H98M116 66H135"/>
<path class="trait" d="M98 60V72L116 60V72Z"/>
<text class="texte" x="107" y="56" font-size="13" text-anchor="middle">V1</text>
<path class="trait" d="M50 98H98M116 98H135"/>
<path class="trait" d="M98 92V104L116 92V104Z"/>
<text class="texte" x="107" y="88" font-size="13" text-anchor="middle">V2</text>
<path class="trait" d="M80 196H98M116 196H135"/>
<path class="trait" d="M98 190V202L116 190V202Z"/>
<text class="texte" x="107" y="186" font-size="13" text-anchor="middle">V3</text>
<path class="trait" d="M50 228H98M116 228H135"/>
<path class="trait" d="M98 222V234L116 222V234Z"/>
<text class="texte" x="107" y="218" font-size="13" text-anchor="middle">V4</text>
<path class="trait" d="M280 66H262M244 66H225"/>
<path class="trait" d="M244 60V72L262 60V72Z"/>
<text class="texte" x="253" y="56" font-size="13" text-anchor="middle">V5</text>
<path class="trait" d="M310 98H262M244 98H225"/>
<path class="trait" d="M244 92V104L262 92V104Z"/>
<text class="texte" x="253" y="88" font-size="13" text-anchor="middle">V6</text>
<path class="trait" d="M280 196H262M244 196H225"/>
<path class="trait" d="M244 190V202L262 190V202Z"/>
<text class="texte" x="253" y="186" font-size="13" text-anchor="middle">V7</text>
<path class="trait" d="M310 228H262M244 228H225"/>
<path class="trait" d="M244 222V234L262 222V234Z"/>
<text class="texte" x="253" y="218" font-size="13" text-anchor="middle">V8</text>
</svg><p>Les huit vannes sont des vannes deux voies tout ou rien. Les flèches donnent le sens de circulation, le même toute l'année dans les tuyauteries extérieures. Au passage de l'été à l'hiver, seules les positions des vannes changent.</p>`
    },
    {
      titre: 'Document 7. La boucle d\'eau',
      html: '<p>Chaque local a sa PAC eau/air réversible raccordée à la boucle. La boucle n\'est pas régulée tant que sa température reste entre 22 et 38 °C.</p><ul><li>En dessous de 22 °C, la pompe 7 démarre : un échangeur réchauffe la boucle avec l\'eau des chaudières ou de la PAC.</li><li>Au-dessus de 38 °C, la pompe 12 et l\'aéroréfrigérant démarrent : ils refroidissent la boucle.</li></ul><table><tr><th>Local</th><th>Hiver</th><th>Demi-saison</th><th>Été</th></tr><tr><td>Salles de réunion</td><td>chauffer</td><td>refroidir</td><td>refroidir</td></tr><tr><td>Restaurant</td><td>chauffer</td><td>refroidir</td><td>refroidir</td></tr><tr><td>Salle de formation</td><td>chauffer</td><td>chauffer</td><td>refroidir</td></tr></table>'
    },
    {
      titre: 'Document 8. Régulation de l\'aéroréfrigérant',
      html: '<p>L\'aéroréfrigérant a huit ventilateurs, commandés par un thermostat à trois étages qui mesure la température de l\'eau à refroidir. La consigne est de 40 °C.</p><table><tr><th>Étage</th><th>Ventilateurs</th><th>Décalage de la coupure par rapport à la consigne</th><th>Différentiel entre enclenchement et coupure</th></tr><tr><td>1</td><td>2</td><td>0 K</td><td>5 K</td></tr><tr><td>2</td><td>2 de plus</td><td>6 K</td><td>5 K</td></tr><tr><td>3</td><td>4 de plus</td><td>12 K</td><td>8 K</td></tr></table><p>Un étage s\'enclenche à la montée en température et se coupe à la descente. L\'enclenchement est au-dessus de la coupure, de la valeur du différentiel.</p>'
    },
    {
      titre: 'Document 9. La pompe 7',
      html: '<table><tr><th>Point de fonctionnement</th><th>Débit</th><th>Hauteur manométrique</th><th>Puissance électrique</th></tr><tr><td>Nominal</td><td>2 m³/h</td><td>6 mCE</td><td>70 W</td></tr><tr><td>Réduit, à vitesse variable</td><td>1 m³/h</td><td>à calculer</td><td>14 W</td></tr></table><p>La pompe est à vitesse variable. Masse volumique de l\'eau : 1 000 kg/m³. Accélération de la pesanteur : 9,81 m/s². Les pertes de charge du réseau varient comme le carré du débit.</p>'
    },
    {
      titre: 'Document 10. Soufflage d\'été dans le restaurant',
      html: `<svg viewBox="0 0 360 260" role="img" aria-labelledby="gcs21-6t gcs21-6d">
<title id="gcs21-6t">Quatre points de soufflage et l'ambiance du restaurant</title>
<desc id="gcs21-6d">Repère température et humidité absolue, avec la courbe de saturation en pointillés. L'ambiance I est à 26 °C et 10,3 g/kg. Les points 1 et 2 sont plus froids que l'ambiance, les points 3 et 4 sont plus chauds.</desc>
<path class="axe" d="M34 14V226H350"/>
<path class="pointille" d="M34 185.5L39.2 179L44.4 172.2L49.6 165.3L54.8 158.1L60 150.7L65.2 143.1L70.4 135.3L75.6 127.2L80.8 118.9L86 110.3L91.2 101.5L96.4 92.4L101.6 83.1L106.8 73.5L112 63.5L117.2 53.3L122.4 42.8L127.6 32"/>
<path class="axe" d="M34 226v4"/>
<text class="texte-doux" x="34" y="245" font-size="13" text-anchor="middle">10</text>
<path class="axe" d="M86 226v4"/>
<text class="texte-doux" x="86" y="245" font-size="13" text-anchor="middle">15</text>
<path class="axe" d="M138 226v4"/>
<text class="texte-doux" x="138" y="245" font-size="13" text-anchor="middle">20</text>
<path class="axe" d="M190 226v4"/>
<text class="texte-doux" x="190" y="245" font-size="13" text-anchor="middle">25</text>
<path class="axe" d="M242 226v4"/>
<text class="texte-doux" x="242" y="245" font-size="13" text-anchor="middle">30</text>
<path class="axe" d="M294 226v4"/>
<text class="texte-doux" x="294" y="245" font-size="13" text-anchor="middle">35</text>
<path class="axe" d="M346 226v4"/>
<text class="texte-doux" x="346" y="245" font-size="13" text-anchor="middle">40</text>
<path class="axe" d="M34 226h-4"/>
<text class="texte-doux" x="27" y="230.5" font-size="13" text-anchor="end">6</text>
<path class="axe" d="M34 176h-4"/>
<text class="texte-doux" x="27" y="180.5" font-size="13" text-anchor="end">8</text>
<path class="axe" d="M34 126h-4"/>
<text class="texte-doux" x="27" y="130.5" font-size="13" text-anchor="end">10</text>
<path class="axe" d="M34 76h-4"/>
<text class="texte-doux" x="27" y="80.5" font-size="13" text-anchor="end">12</text>
<path class="axe" d="M34 26h-4"/>
<text class="texte-doux" x="27" y="30.5" font-size="13" text-anchor="end">14</text>
<text class="texte-doux" x="42" y="20" font-size="13">r (g/kg air sec)</text>
<text class="texte-doux" x="350" y="220" font-size="13" text-anchor="end">θ (°C)</text>
<circle class="point" cx="200.4" cy="118.5" r="4"/>
<text class="texte" x="208.4" y="111.5" font-size="13">I (ambiance)</text>
<circle class="point" cx="106.8" cy="143.5" r="4"/>
<text class="texte" x="114.8" y="157.5" font-size="13">1</text>
<circle class="point" cx="130.7" cy="93.5" r="4"/>
<text class="texte" x="138.7" y="88.5" font-size="13">2</text>
<circle class="point" cx="294" cy="101" r="4"/>
<text class="texte" x="302" y="94" font-size="13">3</text>
<circle class="point" cx="273.2" cy="151" r="4"/>
<text class="texte" x="281.2" y="144" font-size="13">4</text>
</svg><table><tr><th>Point</th><th>Température</th><th>Humidité absolue</th></tr><tr><td>I (ambiance)</td><td>26 °C</td><td>10,3 g/kg</td></tr><tr><td>1</td><td>17 °C</td><td>9,3 g/kg</td></tr><tr><td>2</td><td>19,3 °C</td><td>11,3 g/kg</td></tr><tr><td>3</td><td>35 °C</td><td>11 g/kg</td></tr><tr><td>4</td><td>33 °C</td><td>9 g/kg</td></tr></table><p>Le restaurant reçoit en été des apports de chaleur et des apports d'humidité. L'écart entre l'ambiance et le soufflage ne doit pas dépasser 10 °C.</p>`
    },
    {
      titre: 'Document 11. Eau chaude sanitaire : bilan d\'une année',
      html: '<table><tr><th>Mois</th><th>Énergie consommée (kWh)</th><th>Part du solaire (kWh)</th></tr><tr><td>Janvier</td><td>3 261</td><td>690</td></tr><tr><td>Février</td><td>2 046</td><td>450</td></tr><tr><td>Mars</td><td>1 726</td><td>920</td></tr><tr><td>Avril</td><td>1 343</td><td>1 120</td></tr><tr><td>Mai</td><td>1 598</td><td>1 380</td></tr><tr><td>Juin</td><td>1 750</td><td>1 250</td></tr><tr><td>Juillet</td><td>2 174</td><td>1 430</td></tr><tr><td>Août</td><td>2 430</td><td>1 300</td></tr><tr><td>Septembre</td><td>2 302</td><td>1 150</td></tr><tr><td>Octobre</td><td>1 982</td><td>1 020</td></tr><tr><td>Novembre</td><td>1 854</td><td>590</td></tr><tr><td>Décembre</td><td>2 338</td><td>240</td></tr><tr><td><strong>Total</strong></td><td>24 804</td><td>11 540</td></tr></table><p>Le complément est fourni par une résistance électrique. Projet étudié : ajouter un échangeur pour fournir ce complément avec les chaudières bois, de novembre à mars. Coût : 3 000 €. Prix du kWh : 0,08 € pour l\'électricité, 0,024 € pour le bois.</p>'
    },
    {
      titre: 'Document 12. Photovoltaïque : bilan d\'une année',
      html: '<table><tr><th>Mois</th><th>Consommation du magasin (kWh)</th><th>Production (kWh)</th><th>Production consommée sur place (kWh)</th><th>Production injectée au réseau (kWh)</th></tr><tr><td>Janvier</td><td>191 969</td><td>16 052</td><td>15 636</td><td>416</td></tr><tr><td>Février</td><td>172 237</td><td>32 885</td><td>27 608</td><td>5 277</td></tr><tr><td>Mars</td><td>192 406</td><td>54 390</td><td>47 521</td><td>6 869</td></tr><tr><td>Avril</td><td>170 444</td><td>82 832</td><td>60 609</td><td>22 223</td></tr><tr><td>Mai</td><td>164 156</td><td>107 484</td><td>71 073</td><td>36 411</td></tr><tr><td>Juin</td><td>166 738</td><td>107 068</td><td>83 318</td><td>23 750</td></tr><tr><td>Juillet</td><td>210 849</td><td>107 232</td><td>86 016</td><td>21 216</td></tr><tr><td>Août</td><td>231 258</td><td>94 271</td><td>82 385</td><td>11 886</td></tr><tr><td>Septembre</td><td>175 444</td><td>67 317</td><td>54 621</td><td>12 696</td></tr><tr><td>Octobre</td><td>181 096</td><td>43 778</td><td>39 307</td><td>4 471</td></tr><tr><td>Novembre</td><td>189 288</td><td>19 638</td><td>18 110</td><td>1 528</td></tr><tr><td>Décembre</td><td>191 559</td><td>12 772</td><td>12 292</td><td>480</td></tr><tr><td><strong>Total</strong></td><td>2 237 444</td><td>745 719</td><td>598 496</td><td>147 223</td></tr></table>'
    },
    {
      titre: 'Document 13. Étiquette énergie du magasin',
      html: '<p>Sans les panneaux, la consommation conventionnelle d\'énergie primaire est de 150,82 kWh/(m²·an). La surface retenue est de 28 000 m². Pour l\'électricité, le diagnostic compte 2,58 kWh d\'énergie primaire pour 1 kWh d\'énergie finale.</p><table><tr><th>Classe</th><th>Énergie primaire en kWh/(m²·an)</th></tr><tr><td>A</td><td>30 au plus</td></tr><tr><td>B</td><td>de 31 à 90</td></tr><tr><td>C</td><td>de 91 à 170</td></tr><tr><td>D</td><td>de 171 à 270</td></tr><tr><td>E</td><td>de 271 à 380</td></tr><tr><td>F</td><td>de 381 à 510</td></tr><tr><td>G</td><td>plus de 510</td></tr></table><p>Cette échelle est celle du diagnostic du magasin. Le propriétaire vise la classe B.</p>'
    }
  ],
  parties: [
    {
      titre: 'La chaufferie bois',
      intro: 'Tu étudies le fonctionnement et la protection des chaudières.',
      questions: [
        {
          enonce: 'Les chaudières sont froides. Au bout de combien de temps peut-on compter sur toute leur puissance ? Quelle puissance donne une chaudière de 500 kW une heure après l\'allumage ?',
          documents: [2],
          points: 0.5,
          correction: [
            'La courbe atteint 100 % à 8 h. Il faut donc au moins 8 heures pour disposer de toute la puissance.',
            '$$\\begin{aligned} P = 0{,}25 \\times 500 \\\\[6pt] P = 125\\ \\text{kW} \\end{aligned}$$',
            'Une heure après l\'allumage, la chaudière ne donne que 125 kW.'
          ]
        },
        {
          enonce: 'Déduis-en pourquoi on évite d\'arrêter ces chaudières chaque nuit pendant l\'hiver.',
          documents: [2],
          points: 0.5,
          correction: [
            'Une chaudière bois a une grande inertie : le foyer et les briques réfractaires montent lentement en température.',
            'Avec un arrêt chaque nuit, il faudrait rallumer au moins 8 heures avant l\'ouverture, et le démarrage se ferait à charge partielle. On préfère donc une marche continue, avec une puissance adaptée au besoin.'
          ]
        },
        {
          enonce: 'Quel est le rôle de la vanne trois voies placée sur la chaudière ? Que risque la chaudière si l\'eau revient trop froide ?',
          documents: [1],
          points: 0.75,
          correction: [
            'La vanne envoie une partie de l\'eau chaude du départ vers le retour, par le bipasse. Cette eau se mélange à l\'eau froide qui revient du réseau : l\'eau entre dans la chaudière à 70 °C au moins.',
            'Si le retour est trop froid, la vapeur d\'eau des fumées se condense sur les parois de la chaudière. Ces condensats sont acides : ils corrodent l\'échangeur et encrassent la chaudière.'
          ]
        },
        {
          enonce: 'La vanne est-elle montée en mélange ou en répartition ? Justifie avec le sens des flèches.',
          documents: [1],
          points: 0.5,
          correction: [
            'L\'eau arrive par une seule voie, depuis la chaudière. Elle repart par deux voies : vers la bouteille et vers le bipasse.',
            'Une entrée et deux sorties : la vanne est montée en <strong>répartition</strong>. Le mélange se fait plus loin, au raccordement du bipasse sur le retour.'
          ]
        },
        {
          enonce: 'Décris la chaîne de régulation de cette vanne : grandeur réglée, capteur, consigne, organe qui compare, organe qui agit. Que fait la vanne si la sonde mesure 64 °C ?',
          documents: [1],
          points: 0.75,
          correction: [
            'La grandeur réglée est la température de l\'eau à l\'entrée de la chaudière.',
            '<ul><li>Capteur : la sonde θ, placée sur le retour après le raccordement du bipasse.</li><li>Consigne : 70 °C.</li><li>Comparaison : le régulateur de la chaudière.</li><li>Action : le servomoteur de la vanne trois voies.</li></ul>',
            'À 64 °C, la mesure est sous la consigne. Le régulateur ouvre davantage la voie du bipasse : plus d\'eau à 80 °C passe vers le retour, et la température d\'entrée remonte.'
          ]
        },
        {
          enonce: 'Le départ est à 80 °C et le réseau renvoie l\'eau à 60 °C. Quelle part du débit de la chaudière doit passer par le bipasse pour obtenir 70 °C à l\'entrée ?',
          documents: [1],
          points: 0.5,
          correction: [
            'On note $x$ la part du débit qui passe par le bipasse. Bilan du mélange :',
            '$$\\begin{aligned} 80x + 60(1 - x) = 70 \\\\[6pt] 20x = 10 \\\\[6pt] x = 0{,}5 \\end{aligned}$$',
            'La moitié du débit de la chaudière passe par le bipasse.'
          ]
        },
        {
          enonce: 'Recopie et complète par « marche » ou « arrêt », en période de chauffage : chaudières et PAC pour une température extérieure de 2 °C, puis de 9 °C. Quel circuit reste alimenté en été, et avec quel régime d\'eau ?',
          documents: [0],
          points: 0.5,
          correction: [
            '<table><tr><th>Température extérieure</th><th>Chaudières bois</th><th>PAC</th></tr><tr><td>2 °C</td><td>marche</td><td>arrêt</td></tr><tr><td>9 °C</td><td>arrêt</td><td>marche</td></tr></table>',
            'La limite est à 5 °C : 2 °C est en dessous, 9 °C est au-dessus.',
            'En été, seul le circuit des CTA est alimenté. Il reçoit de l\'eau glacée au régime 7 / 12 °C.'
          ]
        }
      ]
    },
    {
      titre: 'L\'alimentation et la commande électriques',
      intro: 'L\'armoire de la chaufferie est alimentée par un réseau 3 × 400 V + N, 50 Hz. Le schéma des liaisons à la terre est du type TT.',
      questions: [
        {
          enonce: 'Quelle tension y a-t-il entre deux phases ? Entre une phase et le neutre ? Justifie la seconde par un calcul.',
          documents: [],
          points: 0.5,
          correction: [
            'Entre deux phases, la tension vaut 400 V : c\'est la tension composée.',
            '$$\\begin{aligned} V = \\dfrac{U}{\\sqrt{3}} \\\\[6pt] V = \\dfrac{400}{\\sqrt{3}} \\\\[6pt] V = 231\\ \\text{V} \\end{aligned}$$',
            'Entre une phase et le neutre, on trouve 231 V, la tension simple, notée 230 V.'
          ]
        },
        {
          enonce: 'Que signifient les deux lettres du schéma TT ? Quel dispositif doit équiper le départ de l\'armoire pour protéger les personnes contre les contacts indirects ? Explique.',
          documents: [],
          points: 1,
          correction: [
            'Première lettre, T : le neutre du transformateur est relié à la terre.',
            'Seconde lettre, T : les masses des appareils sont reliées à une prise de terre, distincte de celle du neutre.',
            'Il faut un <strong>dispositif différentiel</strong>, seul ou intégré au disjoncteur. Si une phase touche une carcasse métallique, un courant part à la terre. Le dispositif voit que le courant qui revient est plus faible que le courant qui part, et il coupe l\'alimentation.'
          ]
        },
        {
          enonce: 'D2 est un disjoncteur moteur. Contre quels deux défauts protège-t-il la pompe 1 et sa ligne ?',
          documents: [3],
          points: 0.5,
          correction: [
            'D2 protège contre les surcharges, par exemple une pompe bloquée ou trop chargée : c\'est sa partie thermique, réglée sur le courant nominal du moteur.',
            'Il protège aussi contre les courts-circuits : c\'est sa partie magnétique, qui coupe immédiatement.'
          ]
        },
        {
          enonce: 'Donne toutes les conditions à réunir pour que la pompe 1 démarre en marche manuelle.',
          documents: [3],
          points: 0.75,
          correction: [
            'On suit la branche de la bobine KM2, du 24 V au 0 V. Tous les contacts en série doivent être fermés :',
            '<ul><li>KAU fermé : aucun arrêt d\'urgence enfoncé ;</li><li>commutateur SA2 sur MANU P1 ;</li><li>contact KM3 fermé : la pompe 2 est à l\'arrêt ;</li><li>D2 fermé : le disjoncteur moteur est enclenché.</li></ul>',
            'La bobine KM2 est alors alimentée : le contacteur se ferme et la pompe 1 tourne.'
          ]
        },
        {
          enonce: 'Les deux pompes peuvent-elles tourner en même temps ? Justifie avec les contacts du schéma.',
          documents: [3],
          points: 0.5,
          correction: [
            'Non. Un contact KM3 fermé au repos est en série avec la bobine KM2, et un contact KM2 fermé au repos est en série avec la bobine KM3.',
            'Dès qu\'une pompe tourne, son contacteur ouvre la branche de l\'autre. C\'est un verrouillage électrique.'
          ]
        },
        {
          enonce: 'Classe les sept liaisons du document 5 par type : entrée analogique, entrée tout ou rien, sortie analogique, sortie tout ou rien. Combien de voies de chaque type faut-il à l\'automate ?',
          documents: [4],
          points: 0.75,
          correction: [
            'Le type se lit du point de vue de l\'automate : une mesure entre, un ordre sort.',
            '<table><tr><th>Type</th><th>Repères</th><th>Nombre</th></tr><tr><td>Entrée analogique</td><td>a, b, c, d</td><td>4</td></tr><tr><td>Entrée tout ou rien</td><td>aucun</td><td>0</td></tr><tr><td>Sortie analogique</td><td>aucun</td><td>0</td></tr><tr><td>Sortie tout ou rien</td><td>e, f, g</td><td>3</td></tr></table>',
            'Une température varie de façon continue : c\'est une grandeur analogique. Un ordre de marche n\'a que deux états : c\'est du tout ou rien.'
          ]
        }
      ]
    },
    {
      titre: 'Le ballon tampon et la boucle d\'eau',
      intro: 'Tu étudies le changement de saison, puis la récupération entre locaux.',
      questions: [
        {
          enonce: 'Que contient le ballon tampon en hiver ? En été ? Où se place l\'eau la plus chaude, et pourquoi ?',
          documents: [0, 5],
          points: 0.5,
          correction: [
            'En hiver, il contient l\'eau chaude produite par la PAC. En été, il contient de l\'eau glacée.',
            'L\'eau la plus chaude se place en haut dans les deux cas, car elle est moins dense. C\'est la stratification.'
          ]
        },
        {
          enonce: 'Donne la position, ouverte ou fermée, des huit vannes en hiver, puis en été. Le ballon doit rester stratifié.',
          documents: [5],
          points: 1.25,
          correction: [
            '<strong>En hiver</strong>, le départ de la PAC apporte l\'eau la plus chaude : elle doit entrer en haut, par V2. Le réseau puise en haut, par V6. L\'eau refroidie revient du réseau en bas, par V7, et repart vers la PAC par V3.',
            `<svg viewBox="0 0 360 290" role="img" aria-labelledby="gcs21-7t gcs21-7d">
<title id="gcs21-7t">Ballon tampon en hiver</title>
<desc id="gcs21-7d">Circulation de l'eau en hiver. Les tuyauteries des vannes fermées sont en pointillés.</desc>
<rect class="trait" x="135" y="46" width="90" height="202"/>
<text class="texte-doux" x="180" y="66" font-size="13" text-anchor="middle">haut</text>
<text class="texte" x="180" y="140" font-size="13" text-anchor="middle">Ballon</text>
<text class="texte" x="180" y="158" font-size="13" text-anchor="middle">3 000 L</text>
<text class="texte-doux" x="180" y="240" font-size="13" text-anchor="middle">bas</text>
<path class="trait" d="M80 196V32H8M50 98V262H8M280 196V32H352M310 98V262H352"/>
<circle class="point" cx="80" cy="66" r="3"/>
<circle class="point" cx="50" cy="228" r="3"/>
<circle class="point" cx="280" cy="66" r="3"/>
<circle class="point" cx="310" cy="228" r="3"/>
<path class="trait" d="M15 28L8 32L15 36"/>
<path class="trait" d="M29 258L36 262L29 266"/>
<path class="trait" d="M307 28L300 32L307 36"/>
<path class="trait" d="M345 258L352 262L345 266"/>
<text class="texte" x="4" y="20" font-size="13">retour PAC</text>
<text class="texte" x="4" y="281" font-size="13">départ PAC</text>
<text class="texte" x="356" y="20" font-size="13" text-anchor="end">retour réseau</text>
<text class="texte" x="356" y="281" font-size="13" text-anchor="end">départ réseau</text>
<path class="pointille" d="M80 66H98M116 66H135"/>
<path class="trait" d="M98 60V72L116 60V72Z"/>
<text class="texte" x="107" y="56" font-size="13" text-anchor="middle">V1</text>
<path class="trait" d="M50 98H98M116 98H135"/>
<path class="trait" d="M98 92V104L116 92V104Z"/>
<text class="texte" x="107" y="88" font-size="13" text-anchor="middle">V2</text>
<path class="trait" d="M80 196H98M116 196H135"/>
<path class="trait" d="M98 190V202L116 190V202Z"/>
<text class="texte" x="107" y="186" font-size="13" text-anchor="middle">V3</text>
<path class="pointille" d="M50 228H98M116 228H135"/>
<path class="trait" d="M98 222V234L116 222V234Z"/>
<text class="texte" x="107" y="218" font-size="13" text-anchor="middle">V4</text>
<path class="pointille" d="M280 66H262M244 66H225"/>
<path class="trait" d="M244 60V72L262 60V72Z"/>
<text class="texte" x="253" y="56" font-size="13" text-anchor="middle">V5</text>
<path class="trait" d="M310 98H262M244 98H225"/>
<path class="trait" d="M244 92V104L262 92V104Z"/>
<text class="texte" x="253" y="88" font-size="13" text-anchor="middle">V6</text>
<path class="trait" d="M280 196H262M244 196H225"/>
<path class="trait" d="M244 190V202L262 190V202Z"/>
<text class="texte" x="253" y="186" font-size="13" text-anchor="middle">V7</text>
<path class="pointille" d="M310 228H262M244 228H225"/>
<path class="trait" d="M244 222V234L262 222V234Z"/>
<text class="texte" x="253" y="218" font-size="13" text-anchor="middle">V8</text>
</svg>`,
            '<strong>En été</strong>, le départ de la PAC apporte l\'eau la plus froide : elle doit entrer en bas, par V4. Le réseau puise en bas, par V8. L\'eau réchauffée revient en haut, par V5, et repart vers la PAC par V1.',
            `<svg viewBox="0 0 360 290" role="img" aria-labelledby="gcs21-8t gcs21-8d">
<title id="gcs21-8t">Ballon tampon en été</title>
<desc id="gcs21-8d">Circulation de l'eau en été. Les tuyauteries des vannes fermées sont en pointillés.</desc>
<rect class="trait" x="135" y="46" width="90" height="202"/>
<text class="texte-doux" x="180" y="66" font-size="13" text-anchor="middle">haut</text>
<text class="texte" x="180" y="140" font-size="13" text-anchor="middle">Ballon</text>
<text class="texte" x="180" y="158" font-size="13" text-anchor="middle">3 000 L</text>
<text class="texte-doux" x="180" y="240" font-size="13" text-anchor="middle">bas</text>
<path class="trait" d="M80 196V32H8M50 98V262H8M280 196V32H352M310 98V262H352"/>
<circle class="point" cx="80" cy="66" r="3"/>
<circle class="point" cx="50" cy="228" r="3"/>
<circle class="point" cx="280" cy="66" r="3"/>
<circle class="point" cx="310" cy="228" r="3"/>
<path class="trait" d="M15 28L8 32L15 36"/>
<path class="trait" d="M29 258L36 262L29 266"/>
<path class="trait" d="M307 28L300 32L307 36"/>
<path class="trait" d="M345 258L352 262L345 266"/>
<text class="texte" x="4" y="20" font-size="13">retour PAC</text>
<text class="texte" x="4" y="281" font-size="13">départ PAC</text>
<text class="texte" x="356" y="20" font-size="13" text-anchor="end">retour réseau</text>
<text class="texte" x="356" y="281" font-size="13" text-anchor="end">départ réseau</text>
<path class="trait" d="M80 66H98M116 66H135"/>
<path class="trait" d="M98 60V72L116 60V72Z"/>
<text class="texte" x="107" y="56" font-size="13" text-anchor="middle">V1</text>
<path class="pointille" d="M50 98H98M116 98H135"/>
<path class="trait" d="M98 92V104L116 92V104Z"/>
<text class="texte" x="107" y="88" font-size="13" text-anchor="middle">V2</text>
<path class="pointille" d="M80 196H98M116 196H135"/>
<path class="trait" d="M98 190V202L116 190V202Z"/>
<text class="texte" x="107" y="186" font-size="13" text-anchor="middle">V3</text>
<path class="trait" d="M50 228H98M116 228H135"/>
<path class="trait" d="M98 222V234L116 222V234Z"/>
<text class="texte" x="107" y="218" font-size="13" text-anchor="middle">V4</text>
<path class="trait" d="M280 66H262M244 66H225"/>
<path class="trait" d="M244 60V72L262 60V72Z"/>
<text class="texte" x="253" y="56" font-size="13" text-anchor="middle">V5</text>
<path class="pointille" d="M310 98H262M244 98H225"/>
<path class="trait" d="M244 92V104L262 92V104Z"/>
<text class="texte" x="253" y="88" font-size="13" text-anchor="middle">V6</text>
<path class="pointille" d="M280 196H262M244 196H225"/>
<path class="trait" d="M244 190V202L262 190V202Z"/>
<text class="texte" x="253" y="186" font-size="13" text-anchor="middle">V7</text>
<path class="trait" d="M310 228H262M244 228H225"/>
<path class="trait" d="M244 222V234L262 222V234Z"/>
<text class="texte" x="253" y="218" font-size="13" text-anchor="middle">V8</text>
</svg>`,
            '<table><tr><th>Saison</th><th>Vannes ouvertes</th><th>Vannes fermées</th></tr><tr><td>Hiver</td><td>V2, V3, V6, V7</td><td>V1, V4, V5, V8</td></tr><tr><td>Été</td><td>V1, V4, V5, V8</td><td>V2, V3, V6, V7</td></tr></table>'
          ]
        },
        {
          enonce: 'En demi-saison, certains locaux demandent du froid et d\'autres du chaud au même moment. Donne deux raisons.',
          documents: [6],
          points: 0.5,
          correction: [
            'L\'orientation des locaux est différente : une façade au soleil reçoit des apports que l\'autre ne reçoit pas.',
            'Les apports internes sont différents : les personnes, l\'éclairage et les cuissons du restaurant dégagent beaucoup de chaleur, une salle peu occupée presque pas.'
          ]
        },
        {
          enonce: 'Pour chaque local en demi-saison, l\'échangeur de la PAC placé côté air du local est-il évaporateur ou condenseur ? Dans quel sens va la chaleur entre la PAC et la boucle ?',
          documents: [6],
          points: 0.5,
          correction: [
            '<table><tr><th>Local</th><th>Échangeur côté air</th><th>Chaleur et boucle</th></tr><tr><td>Salles de réunion</td><td>évaporateur</td><td>rejetée dans la boucle</td></tr><tr><td>Restaurant</td><td>évaporateur</td><td>rejetée dans la boucle</td></tr><tr><td>Salle de formation</td><td>condenseur</td><td>prélevée dans la boucle</td></tr></table>',
            'Pour refroidir un local, on évapore le fluide dans l\'échangeur côté air. Pour le chauffer, on l\'y condense.'
          ]
        },
        {
          enonce: 'Que font les pompes 7 et 12 quand la boucle est à 20 °C ? À 30 °C ? À 41 °C ? Pourquoi la demi-saison est-elle la période la plus économique ?',
          documents: [6],
          points: 0.5,
          correction: [
            '<table><tr><th>Boucle</th><th>Pompe 7</th><th>Pompe 12 et aéroréfrigérant</th></tr><tr><td>20 °C</td><td>marche</td><td>arrêt</td></tr><tr><td>30 °C</td><td>arrêt</td><td>arrêt</td></tr><tr><td>41 °C</td><td>arrêt</td><td>marche</td></tr></table>À 41 °C, l\'eau circule dans l\'aéroréfrigérant, mais ses ventilateurs ne tournent pas encore : le document 8 fixe leur mise en marche.',
            'En demi-saison, la chaleur retirée aux locaux trop chauds sert à chauffer les autres. Les apports et les prélèvements s\'équilibrent : la boucle reste entre 22 et 38 °C, sans chaudière et sans aéroréfrigérant.'
          ]
        },
        {
          enonce: 'Calcule la température de coupure et la température d\'enclenchement de chaque étage de l\'aéroréfrigérant. Combien de ventilateurs tournent à 48 °C si l\'eau s\'est réchauffée depuis 35 °C ? Si elle s\'est refroidie depuis 62 °C ?',
          documents: [7],
          points: 0.75,
          correction: [
            'Coupure : consigne plus décalage. Enclenchement : coupure plus différentiel.',
            '<table><tr><th>Étage</th><th>Coupure</th><th>Enclenchement</th></tr><tr><td>1</td><td>40 + 0 = 40 °C</td><td>40 + 5 = 45 °C</td></tr><tr><td>2</td><td>40 + 6 = 46 °C</td><td>46 + 5 = 51 °C</td></tr><tr><td>3</td><td>40 + 12 = 52 °C</td><td>52 + 8 = 60 °C</td></tr></table>',
            `<svg viewBox="0 0 360 232" role="img" aria-labelledby="gcs21-5t gcs21-5d">
<title id="gcs21-5t">Étages de l'aéroréfrigérant selon la température</title>
<desc id="gcs21-5d">À la montée, les étages s'enclenchent à 45, 51 et 60 °C. À la descente, ils se coupent à 52, 46 et 40 °C.</desc>
<path class="axe" d="M50 20V180H352"/>
<path class="trait" d="M50 170H149M94 130H215M160 90H314M226 40H341.5"/>
<path class="trait" d="M149 170V130M94 130V170"/>
<path class="trait" d="M145 154L149 147L153 154"/>
<path class="trait" d="M90 148L94 155L98 148"/>
<path class="trait" d="M215 130V90M160 90V130"/>
<path class="trait" d="M211 114L215 107L219 114"/>
<path class="trait" d="M156 108L160 115L164 108"/>
<path class="trait" d="M314 90V40M226 40V90"/>
<path class="trait" d="M310 69L314 62L318 69"/>
<path class="trait" d="M222 63L226 70L230 63"/>
<path class="axe" d="M94 180v4"/>
<text class="texte-doux" x="94" y="198" font-size="13" text-anchor="middle">40</text>
<path class="axe" d="M149 180v4"/>
<text class="texte-doux" x="149" y="198" font-size="13" text-anchor="middle">45</text>
<path class="axe" d="M215 180v4"/>
<text class="texte-doux" x="215" y="198" font-size="13" text-anchor="middle">51</text>
<path class="axe" d="M314 180v4"/>
<text class="texte-doux" x="314" y="198" font-size="13" text-anchor="middle">60</text>
<path class="axe" d="M160 180v4"/>
<text class="texte-doux" x="163" y="212" font-size="13" text-anchor="middle">46</text>
<path class="axe" d="M226 180v4"/>
<text class="texte-doux" x="229" y="212" font-size="13" text-anchor="middle">52</text>
<text class="texte-doux" x="44" y="174.5" font-size="13" text-anchor="end">0</text>
<text class="texte-doux" x="44" y="134.5" font-size="13" text-anchor="end">2</text>
<text class="texte-doux" x="44" y="94.5" font-size="13" text-anchor="end">4</text>
<text class="texte-doux" x="44" y="44.5" font-size="13" text-anchor="end">8</text>
<text class="texte-doux" x="56" y="24" font-size="13">ventilateurs en marche</text>
<text class="texte-doux" x="352" y="224" font-size="13" text-anchor="end">θ (°C)</text>
</svg>`,
            'À la montée, 48 °C dépasse 45 °C mais pas 51 °C : seul l\'étage 1 est enclenché, donc <strong>2 ventilateurs</strong> tournent.',
            'À la descente depuis 62 °C, l\'étage 3 s\'est coupé à 52 °C. L\'étage 2 ne se coupe qu\'à 46 °C : les étages 1 et 2 restent en marche, donc <strong>4 ventilateurs</strong> tournent.'
          ]
        }
      ]
    },
    {
      titre: 'La pompe à vitesse variable et le soufflage du restaurant',
      intro: 'Deux études séparées : la pompe 7, puis l\'air soufflé en été.',
      questions: [
        {
          enonce: 'Calcule la puissance hydraulique de la pompe 7 au point nominal, puis son rendement.',
          documents: [8],
          points: 1.25,
          correction: [
            'On convertit le débit, puis on applique $P_h = \\rho g q_v H$.',
            '$$\\begin{aligned} q_v = \\dfrac{2}{3600} \\\\[6pt] q_v = 5{,}56 \\times 10^{-4}\\ \\text{m}^3\\text{/s} \\end{aligned}$$',
            '$$\\begin{aligned} P_h = 1000 \\times 9{,}81 \\times \\dfrac{2}{3600} \\times 6 \\\\[6pt] P_h = 32{,}7\\ \\text{W} \\end{aligned}$$',
            '$$\\begin{aligned} \\eta = \\dfrac{32{,}7}{70} \\\\[6pt] \\eta = 0{,}467 \\end{aligned}$$',
            'La pompe fournit 32,7 W à l\'eau pour 70 W électriques : son rendement est d\'environ 47 %.'
          ]
        },
        {
          enonce: 'Le débit est réduit à 1 m³/h. Calcule la nouvelle hauteur manométrique nécessaire.',
          documents: [8],
          points: 0.5,
          correction: [
            'Les pertes de charge varient comme le carré du débit.',
            '$$\\begin{aligned} H = 6 \\times \\left(\\dfrac{1}{2}\\right)^2 \\\\[6pt] H = 1{,}5\\ \\text{mCE} \\end{aligned}$$',
            'Pour un débit deux fois plus petit, il faut une hauteur quatre fois plus petite, soit 1,5 mCE.'
          ]
        },
        {
          enonce: 'Avec une vanne trois voies, la pompe garderait son point nominal. De quel pourcentage la vitesse variable réduit-elle la puissance électrique à 1 m³/h ? Donne un autre avantage.',
          documents: [8],
          points: 0.75,
          correction: [
            '$$\\begin{aligned} \\dfrac{70 - 14}{70} = 0{,}80 \\end{aligned}$$',
            'La puissance électrique absorbée baisse de 80 %.',
            'La puissance de l\'échangeur se règle directement par le débit : on peut se passer de vanne trois voies et de son servomoteur. L\'installation est plus simple.'
          ]
        },
        {
          enonce: 'Parmi les quatre points de soufflage proposés, lesquels sont à écarter pour climatiser le restaurant ? Justifie pour chacun.',
          documents: [9],
          points: 1,
          correction: [
            'L\'air soufflé doit retirer de la chaleur et de l\'humidité au local. Il doit donc être plus froid <strong>et</strong> plus sec que l\'ambiance I.',
            '<ul><li>Points 3 et 4 : 35 °C et 33 °C sont au-dessus de 26 °C. Ils chaufferaient le local.</li><li>Point 2 : 19,3 °C convient, mais 11,3 g/kg dépasse 10,3 g/kg. Il apporterait de l\'humidité à une salle qui en reçoit déjà.</li></ul>',
            'Il reste le <strong>point 1</strong> : 17 °C et 9,3 g/kg.'
          ]
        },
        {
          enonce: 'Vérifie l\'écart de température pour le point retenu. Pourquoi limite-t-on cet écart ?',
          documents: [9],
          points: 0.5,
          correction: [
            '$$\\begin{aligned} 26 - 17 = 9\\ \\text{°C} \\end{aligned}$$',
            'L\'écart de 9 °C est inférieur à la limite de 10 °C : le point 1 convient.',
            'Un air soufflé trop froid tombe sur les clients et crée une sensation de courant d\'air. Limiter l\'écart protège le confort.'
          ]
        }
      ]
    },
    {
      titre: 'Le solaire sur le toit',
      intro: 'Tu dresses le bilan de l\'eau chaude solaire, puis celui des panneaux photovoltaïques.',
      questions: [
        {
          enonce: 'Calcule le taux de couverture solaire de l\'eau chaude sanitaire sur l\'année.',
          documents: [10],
          points: 0.5,
          correction: [
            '$$\\begin{aligned} \\tau = \\dfrac{11\\,540}{24\\,804} \\\\[6pt] \\tau = 0{,}465 \\end{aligned}$$',
            'Le soleil couvre 46,5 % des besoins annuels d\'eau chaude.'
          ]
        },
        {
          enonce: 'Pourquoi n\'installe-t-on pas assez de capteurs pour couvrir 100 % du besoin toute l\'année ?',
          documents: [10],
          points: 0.25,
          correction: [
            'Il faudrait une surface de capteurs calculée sur le mois le moins ensoleillé. L\'été, la production dépasserait largement le besoin : le ballon et les capteurs risqueraient la surchauffe, et l\'installation coûterait trop cher.'
          ]
        },
        {
          enonce: 'De novembre à mars, quelle énergie d\'appoint faudrait-il fournir ? Calcule l\'économie annuelle si le bois remplace l\'électricité.',
          documents: [10],
          points: 1,
          correction: [
            'On additionne les cinq mois : novembre, décembre, janvier, février et mars.',
            'Énergie consommée :',
            '$$\\begin{gathered} 1854 + 2338 + 3261 \\\\ {} + 2046 + 1726 \\\\ = 11\\,225\\ \\text{kWh} \\end{gathered}$$',
            'Part du solaire :',
            '$$\\begin{gathered} 590 + 240 + 690 \\\\ {} + 450 + 920 \\\\ = 2\\,890\\ \\text{kWh} \\end{gathered}$$',
            'Appoint à fournir :',
            '$$\\begin{aligned} Q = 11\\,225 - 2\\,890 \\\\[6pt] Q = 8\\,335\\ \\text{kWh} \\end{aligned}$$',
            'Économie, avec la différence de prix entre les deux énergies :',
            '$$\\begin{aligned} G = 8\\,335 \\times (0{,}08 - 0{,}024) \\\\[6pt] G = 466{,}76\\ \\text{euros} \\end{aligned}$$',
            'Le bois ferait économiser environ 467 € par an.'
          ]
        },
        {
          enonce: 'Calcule le temps de retour du projet. Cite deux éléments que ce calcul simplifié oublie.',
          documents: [10],
          points: 0.5,
          correction: [
            '$$\\begin{aligned} t = \\dfrac{3000}{466{,}76} \\\\[6pt] t = 6{,}4\\ \\text{ans} \\end{aligned}$$',
            'Le projet est remboursé en un peu plus de 6 ans, ce qui est acceptable pour un équipement qui dure bien plus longtemps.',
            'Le calcul oublie par exemple le rendement de la chaudière bois et les pertes du réseau, l\'électricité de la pompe ajoutée, l\'entretien, ou l\'évolution du prix des énergies.'
          ]
        },
        {
          enonce: 'Comment appelle-t-on ce mode d\'exploitation des panneaux ? Pourquoi une partie de la production est-elle injectée au réseau, alors que le magasin consomme chaque mois plus qu\'il ne produit ?',
          documents: [11],
          points: 0.5,
          correction: [
            'C\'est l\'autoconsommation avec vente du surplus.',
            'La production et la consommation n\'ont pas lieu au même moment. Un dimanche ensoleillé, le magasin fermé consomme peu et les panneaux produisent beaucoup. Sans batterie, le surplus de l\'instant part au réseau.'
          ]
        },
        {
          enonce: 'Calcule la part de la production consommée sur place, puis la part de la consommation du magasin couverte par les panneaux.',
          documents: [11],
          points: 0.5,
          correction: [
            '$$\\begin{aligned} \\dfrac{598\\,496}{745\\,719} = 0{,}803 \\\\[6pt] \\dfrac{598\\,496}{2\\,237\\,444} = 0{,}267 \\end{aligned}$$',
            'Le magasin consomme sur place 80,3 % de sa production. Les panneaux couvrent 26,7 % de sa consommation.'
          ]
        },
        {
          enonce: 'L\'électricité consommée sur place se déduit de la consommation conventionnelle. Calcule la nouvelle consommation d\'énergie primaire par m², puis conclus : la classe B est-elle atteinte ?',
          documents: [11, 12],
          points: 0.75,
          correction: [
            'Énergie primaire évitée :',
            '$$\\begin{aligned} 598\\,496 \\times 2{,}58 \\\\[6pt] = 1\\,544\\,120\\ \\text{kWh} \\end{aligned}$$',
            'Par m² :',
            '$$\\begin{aligned} \\dfrac{1\\,544\\,120}{28\\,000} = 55{,}15\\ \\text{kWh/m}^2 \\end{aligned}$$',
            'Nouvelle consommation :',
            '$$\\begin{aligned} 150{,}82 - 55{,}15 = 95{,}67 \\end{aligned}$$',
            'Le magasin consomme 95,67 kWh/(m²·an) d\'énergie primaire. Il reste en classe C. La classe B demande 90 au plus : il manque un peu moins de 6 kWh/(m²·an).'
          ]
        }
      ]
    }
  ]
});
