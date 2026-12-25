/* =========================================================
   Spark Learning – data/sujets/gc-sujet-2020.js
   Sujet d'entraînement de génie climatique : Immeuble de bureaux à panneaux rayonnants
   Règles de contenu : docs/guide-contenu-al.md
   ========================================================= */

window.SUJETS.push({
  id: 'gc-sujet-2020',
  subject: 'fed',
  title: 'Immeuble de bureaux à panneaux rayonnants',
  resume: 'Étude d\'un immeuble de bureaux chauffé et rafraîchi par des panneaux rayonnants et une pompe à chaleur réversible.',
  source: 'D\'après le sujet de BTS FED, session 2020',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées. Ce sujet suit les règles en vigueur à l\'époque de la session.',
  presentation: 'Un immeuble de bureaux de 6 288 m² est construit dans le Rhône, avec un rez-de-chaussée et deux étages. Une pompe à chaleur air/eau réversible alimente des panneaux rayonnants au plafond et des centrales d\'air.<br/><br/>Conditions extérieures : −11 °C et 95 % d\'humidité relative en hiver, 31 °C et 35 % en été. Température des bureaux : 19 °C en hiver et 26 °C en été. L\'humidité intérieure n\'est pas réglée.<br/><br/>Tu travailles au bureau d\'études. Tu vérifies la solution retenue, sa régulation et le choix de la pompe à chaleur.',
  documents: [
    {
      titre: 'Document 1. Description des installations',
      html: '<p>Une pompe à chaleur air/eau réversible, en terrasse, chauffe en hiver et rafraîchit en été. L\'eau est distribuée en six zones : quatre façades et deux patios. Chaque zone a une pompe double et un réchauffeur électrique d\'appoint pour les grands froids.</p><p>Des panneaux rayonnants de plafond chauffent et rafraîchissent les bureaux. Chaque groupe de panneaux a une vanne deux voies en tout ou rien.</p><p>Deux centrales d\'air double flux soufflent l\'air neuf dans les bureaux, à 19 °C en hiver et 26 °C en été. Elles ont des filtres, une roue de récupération et une batterie à eau. Une troisième centrale chauffe et rafraîchit la salle de conférence.</p><p>Deux ventilations mécaniques simple flux, A et B, extraient l\'air des sanitaires et du sous-sol. La ventilation A extrait 360 m³/h à chacun des trois niveaux et 260 m³/h au sous-sol.</p>'
    },
    {
      titre: 'Document 2. Schéma de principe hydraulique',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 362" role="img" aria-labelledby="gc20-hyd-t gc20-hyd-d">
          <title id="gc20-hyd-t">Schéma de principe hydraulique</title>
          <desc id="gc20-hyd-d">En bas, la pompe à chaleur est reliée à deux collecteurs par une pompe repérée 1, un manomètre repéré 2 et un ballon tampon. En haut à gauche, un départ alimente des panneaux avec une vanne à trois voies. En haut à droite, un départ alimente une batterie repérée 3 avec une vanne à deux voies et une pompe à vitesse variable.</desc>
          <path class="trait" d="M14 200H350M14 214H350"/>
          <rect class="point" x="14" y="248" width="70" height="60"/><text class="texte" x="49" y="283" font-size="13" text-anchor="middle">PAC</text>
          <path class="trait" d="M84 262H104V200M190 214V232M190 276V294H84"/>
          <rect class="point" x="174" y="232" width="32" height="44"/><text class="texte" x="214" y="258" font-size="13">Ballon tampon</text>
          <circle class="point" cx="134" cy="294" r="11"/><path class="trait" d="M140.1 303.1L123 294L140.1 284.9"/><circle class="point" cx="134" cy="268" r="10"/><text class="texte" x="134" y="272.5" font-size="13" text-anchor="middle">1</text>
          <path class="trait" d="M156 294V324H146M122 324H112V294"/><path class="point" d="M156 310L162 304L150 304Z"/><path class="point" d="M156 310L150 316L162 316Z"/><path class="point" d="M112 310L118 304L106 304Z"/><path class="point" d="M112 310L106 316L118 316Z"/><circle class="point" cx="134" cy="324" r="12"/><path class="trait" d="M134 324L141 317"/><circle class="point" cx="134" cy="350" r="10"/><text class="texte" x="134" y="354.5" font-size="13" text-anchor="middle">2</text>
          <path class="trait" d="M100 230L104 223L108 230"/><path class="trait" d="M104 298L97 294L104 290"/>
          <path class="trait" d="M50 200V44H64M116 44H140V214M50 140H140"/>
          <rect class="point" x="64" y="32" width="52" height="24"/><text class="texte" x="90" y="20" font-size="13" text-anchor="middle">Panneaux</text>
          <path class="point" d="M50 140L56 131L44 131Z"/><path class="point" d="M50 140L44 149L56 149Z"/><path class="point" d="M50 140L59 146L59 134Z"/><path class="pointille" d="M41 140H34"/><rect class="point" x="16" y="131" width="18" height="18"/><text class="texte" x="25" y="145" font-size="13" text-anchor="middle">M</text>
          <circle class="point" cx="50" cy="96" r="11"/><path class="trait" d="M40.9 102.1L50 85L59.1 102.1"/><path class="point" d="M140 74L146 65L134 65Z"/><path class="point" d="M140 74L134 83L146 83Z"/><path class="trait" d="M144 106L140 113L136 106"/><path class="trait" d="M104 144L97 140L104 136"/><path class="trait" d="M46 180L50 173L54 180"/>
          <text class="texte" x="64" y="86" font-size="13">35 °C</text><text class="texte" x="64" y="103" font-size="13">15 °C</text>
          <text class="texte" x="148" y="106" font-size="13">33 °C</text><text class="texte" x="148" y="123" font-size="13">18 °C</text>
          <path class="trait" d="M240 200V44H256M300 44H320V214"/>
          <rect class="point" x="256" y="28" width="44" height="32"/><path class="trait" d="M256 60L300 28"/><circle class="point" cx="278" cy="14" r="10"/><text class="texte" x="278" y="18.5" font-size="13" text-anchor="middle">3</text>
          <circle class="point" cx="240" cy="140" r="11"/><path class="trait" d="M230.9 146.1L240 129L249.1 146.1"/><path class="trait" d="M226 156L256 124M256 124L250 126M256 124L254 131"/>
          <path class="point" d="M320 96L326 87L314 87Z"/><path class="point" d="M320 96L314 105L326 105Z"/><path class="trait" d="M324 136L320 143L316 136"/><path class="trait" d="M236 88L240 81L244 88"/>
          <text class="texte" x="252" y="86" font-size="13">35 °C</text><text class="texte" x="252" y="103" font-size="13">7 °C</text>
          <text class="texte" x="314" y="166" font-size="13" text-anchor="end">30 °C</text><text class="texte" x="314" y="183" font-size="13" text-anchor="end">12 °C</text>
          <text class="texte-doux" x="204" y="58" font-size="13" text-anchor="middle">Centrale</text><text class="texte-doux" x="204" y="75" font-size="13" text-anchor="middle">d'air</text>
        </svg><figcaption>Températures d'eau : hiver en haut, été en bas. La pompe à chaleur produit de l'eau à 35 °C l'hiver et à 7 °C l'été. Un seul des six départs de panneaux est dessiné. La pompe du départ des centrales d'air est à vitesse variable.</figcaption></figure>`
    },
    {
      titre: 'Document 3. Panneaux rayonnants',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 116" role="img" aria-labelledby="gc20-coupe-t gc20-coupe-d">
          <title id="gc20-coupe-t">Coupe d'un panneau rayonnant</title>
          <desc id="gc20-coupe-d">Une tôle d'aluminium plane est fixée sous quatre tubes de cuivre. Un isolant couvre le dessus.</desc>
          <path class="trait" d="M20 90H250M20 90V40M250 90V40"/>
          <rect class="trait-doux" x="30" y="24" width="210" height="32"/><path class="trait-doux" d="M30 56L50 24L70 56L90 24L110 56L130 24L150 56L170 24L190 56L210 24L230 56"/>
          <circle class="point" cx="60" cy="77" r="9"/><path class="trait" d="M46 88H74"/><circle class="point" cx="110" cy="77" r="9"/><path class="trait" d="M96 88H124"/><circle class="point" cx="160" cy="77" r="9"/><path class="trait" d="M146 88H174"/><circle class="point" cx="210" cy="77" r="9"/><path class="trait" d="M196 88H224"/>
          <text class="texte" x="264" y="44" font-size="13">Isolant 40 mm</text><text class="texte" x="264" y="76" font-size="13">Tubes d'eau</text><text class="texte" x="264" y="95" font-size="13">Aluminium</text>
        </svg><figcaption>Coupe d'un panneau de 595 mm de large, à 4 tubes. Longueur : 3 m.</figcaption></figure><figure class="al-figure"><svg viewBox="0 0 360 206" role="img" aria-labelledby="gc20-plan-t gc20-plan-d">
          <title id="gc20-plan-t">Raccordement de quatre panneaux d'un bureau ouvert</title>
          <desc id="gc20-plan-d">Deux groupes sont raccordés sur les tuyaux d'aller et de retour. Dans chaque groupe, l'eau traverse une vanne deux voies puis deux panneaux l'un après l'autre.</desc>
          <path class="trait" d="M10 34H350M10 52H350"/>
          <text class="texte-doux" x="10" y="22" font-size="13">Aller</text><text class="texte-doux" x="10" y="72" font-size="13">Retour</text>
          <path class="trait" d="M60 34V96M60 180V192H136V180M136 96V52"/><path class="point" d="M60 78L66 69L54 69Z"/><path class="point" d="M60 78L54 87L66 87Z"/><path class="trait" d="M132 80L136 73L140 80"/><rect class="point" x="36" y="96" width="48" height="84"/><rect class="point" x="112" y="96" width="48" height="84"/><text class="texte" x="60" y="142" font-size="13" text-anchor="middle">3 m</text><text class="texte" x="136" y="142" font-size="13" text-anchor="middle">3 m</text><circle class="point" cx="60" cy="34" r="2.5"/><circle class="point" cx="136" cy="52" r="2.5"/><path class="trait" d="M220 34V96M220 180V192H296V180M296 96V52"/><path class="point" d="M220 78L226 69L214 69Z"/><path class="point" d="M220 78L214 87L226 87Z"/><path class="trait" d="M292 80L296 73L300 80"/><rect class="point" x="196" y="96" width="48" height="84"/><rect class="point" x="272" y="96" width="48" height="84"/><text class="texte" x="220" y="142" font-size="13" text-anchor="middle">3 m</text><text class="texte" x="296" y="142" font-size="13" text-anchor="middle">3 m</text><circle class="point" cx="220" cy="34" r="2.5"/><circle class="point" cx="296" cy="52" r="2.5"/>
        </svg><figcaption>Bureau ouvert avec 4 panneaux. Un régulateur commande chaque vanne. Une sonde de température d'ambiance sert pour une zone de 10 panneaux.</figcaption></figure><p>Puissance de chauffage de ce modèle, par mètre de longueur. ΔT est l'écart entre la température moyenne de l'eau et celle de la pièce.</p><table><thead><tr><th>ΔT (°C)</th><th>5</th><th>10</th><th>15</th><th>20</th><th>25</th></tr></thead><tbody><tr><td>Puissance (W/m)</td><td>20</td><td>47</td><td>76</td><td>107</td><td>140</td></tr></tbody></table>`
    },
    {
      titre: 'Document 4. Humidité absolue de l\'air',
      html: '<p>Air saturé :</p><table><thead><tr><th>Température (°C)</th><th>13</th><th>14</th><th>15</th><th>16</th><th>17</th><th>18</th></tr></thead><tbody><tr><td>r (g/kg)</td><td>9,3</td><td>10,0</td><td>10,7</td><td>11,4</td><td>12,1</td><td>12,9</td></tr></tbody></table><p>Air à étudier :</p><table><thead><tr><th>Air</th><th>θ (°C)</th><th>HR (%)</th><th>r (g/kg)</th></tr></thead><tbody><tr><td>Extérieur en été</td><td>31</td><td>35</td><td>9,8</td></tr><tr><td>Petite salle de réunion</td><td>26</td><td>60</td><td>12,6</td></tr></tbody></table>'
    },
    {
      titre: 'Document 5. Vanne à trois voies d\'un départ de panneaux en été',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 290" role="img" aria-labelledby="gc20-v3-t gc20-v3-d">
          <title id="gc20-v3-t">Température de départ selon l'ouverture de la vanne à trois voies</title>
          <desc id="gc20-v3-d">La température de départ vaut 18 °C quand la vanne est fermée, 14,2 °C à 20 % d'ouverture, 11,3 °C à 40 %, et 7 °C à 100 %.</desc>
          <path class="axe" d="M44 20V246H352"/>
          <path class="axe" opacity="0.35" d="M74.2 30V246M104.4 30V246M134.6 30V246M164.8 30V246M195 30V246M225.2 30V246M255.4 30V246M285.6 30V246M315.8 30V246M346 30V246M44 229.4H346M44 196.2H346M44 162.9H346M44 129.7H346M44 96.5H346M44 63.2H346"/>
          <path class="axe" d="M44 246v4"/>
          <text class="texte-doux" x="44" y="264" font-size="13" text-anchor="middle">0</text>
          <path class="axe" d="M74.2 246v4"/>
          <text class="texte-doux" x="74.2" y="264" font-size="13" text-anchor="middle">10</text>
          <path class="axe" d="M104.4 246v4"/>
          <text class="texte-doux" x="104.4" y="264" font-size="13" text-anchor="middle">20</text>
          <path class="axe" d="M134.6 246v4"/>
          <text class="texte-doux" x="134.6" y="264" font-size="13" text-anchor="middle">30</text>
          <path class="axe" d="M164.8 246v4"/>
          <text class="texte-doux" x="164.8" y="264" font-size="13" text-anchor="middle">40</text>
          <path class="axe" d="M195 246v4"/>
          <text class="texte-doux" x="195" y="264" font-size="13" text-anchor="middle">50</text>
          <path class="axe" d="M225.2 246v4"/>
          <text class="texte-doux" x="225.2" y="264" font-size="13" text-anchor="middle">60</text>
          <path class="axe" d="M255.4 246v4"/>
          <text class="texte-doux" x="255.4" y="264" font-size="13" text-anchor="middle">70</text>
          <path class="axe" d="M285.6 246v4"/>
          <text class="texte-doux" x="285.6" y="264" font-size="13" text-anchor="middle">80</text>
          <path class="axe" d="M315.8 246v4"/>
          <text class="texte-doux" x="315.8" y="264" font-size="13" text-anchor="middle">90</text>
          <path class="axe" d="M346 246v4"/>
          <text class="texte-doux" x="346" y="264" font-size="13" text-anchor="middle">100</text>
          <path class="axe" d="M44 229.4h-4"/>
          <text class="texte-doux" x="37" y="233.9" font-size="13" text-anchor="end">7</text>
          <path class="axe" d="M44 196.2h-4"/>
          <text class="texte-doux" x="37" y="200.7" font-size="13" text-anchor="end">9</text>
          <path class="axe" d="M44 162.9h-4"/>
          <text class="texte-doux" x="37" y="167.4" font-size="13" text-anchor="end">11</text>
          <path class="axe" d="M44 129.7h-4"/>
          <text class="texte-doux" x="37" y="134.2" font-size="13" text-anchor="end">13</text>
          <path class="axe" d="M44 96.5h-4"/>
          <text class="texte-doux" x="37" y="101" font-size="13" text-anchor="end">15</text>
          <path class="axe" d="M44 63.2h-4"/>
          <text class="texte-doux" x="37" y="67.7" font-size="13" text-anchor="end">17</text>
          <text class="texte-doux" x="4" y="14" font-size="13">Température de départ (°C)</text>
          <text class="texte-doux" x="350" y="283" font-size="13" text-anchor="end">Ouverture côté eau à 7 °C (%)</text>
          <path class="trait" d="M44 46.6L74.2 79.8L104.4 109.8L134.6 135.5L164.8 157.9L195 177L225.2 192.8L255.4 206.1L285.6 217.8L315.8 224.4L346 229.4"/>
        </svg><figcaption>Courbe tracée pour un retour des panneaux à 18 °C et une eau produite à 7 °C.</figcaption></figure>`
    },
    {
      titre: 'Document 6. Régulation des panneaux d\'un bureau',
      html: '<table><thead><tr><th>Situation</th><th>Consigne en chaud</th><th>Consigne en froid</th></tr></thead><tbody><tr><td>Inoccupation : nuit et week-end</td><td>16 °C</td><td>30 °C</td></tr><tr><td>Veille : jour ouvré, aucune présence détectée</td><td>18 °C</td><td>28 °C</td></tr><tr><td>Occupation : présence détectée</td><td>19 °C</td><td>26 °C</td></tr></tbody></table><p>Vannes en tout ou rien, hystérésis de 1 °C centrée sur la consigne. La vanne ne s\'ouvre pour chauffer que si le réseau est en mode chaud, et pour rafraîchir que s\'il est en mode froid.</p><p>Chaque régulateur gère un groupe de deux panneaux et l\'éclairage de la même zone. Il reçoit une sonde de température d\'ambiance, une sonde combinée d\'humidité et de température placée près des panneaux, un détecteur de présence et une sonde de luminosité. L\'éclairage est commandé en tout ou rien.</p>'
    },
    {
      titre: 'Document 7. Caractéristiques de la pompe à chaleur',
      html: '<table><thead><tr><th>Mode froid, régime nominal</th><th>Valeur</th></tr></thead><tbody><tr><td>Puissance frigorifique</td><td>322 kW</td></tr><tr><td>Eau, entrée / sortie</td><td>12 °C / 7 °C</td></tr><tr><td>Débit d\'eau</td><td>55,4 m³/h</td></tr></tbody></table><p>Mode chaud, air extérieur à 7 °C :</p><table><thead><tr><th>Eau, entrée / sortie</th><th>Puissance calorifique</th><th>Puissance absorbée</th></tr></thead><tbody><tr><td>30 °C / 35 °C</td><td>346 kW</td><td>91 kW</td></tr></tbody></table><p>Mode froid à charge partielle :</p><table><thead><tr><th>Charge</th><th>Puissance frigorifique</th><th>Puissance absorbée</th><th>Part de la saison</th></tr></thead><tbody><tr><td>100 %</td><td>322 kW</td><td>112 kW</td><td>3 %</td></tr><tr><td>75 %</td><td>343 kW</td><td>103 kW</td><td>33 %</td></tr><tr><td>50 %</td><td>362 kW</td><td>95 kW</td><td>41 %</td></tr><tr><td>25 %</td><td>415 kW</td><td>69 kW</td><td>23 %</td></tr></tbody></table><p>Les puissances sont celles de la machine à pleine puissance, pour la température d\'air extérieur associée à chaque charge. L\'ESEER est la moyenne des quatre EER, chacun étant pondéré par sa part de la saison.</p>'
    },
    {
      titre: 'Document 8. Niveau sonore de la pompe à chaleur',
      html: '<table><thead><tr><th>Fréquence (Hz)</th><th>125</th><th>250</th><th>500</th><th>1 000</th><th>2 000</th><th>4 000</th><th>8 000</th></tr></thead><tbody><tr><td>Niveau de la machine (dB)</td><td>50</td><td>49</td><td>48</td><td>46</td><td>41</td><td>36</td><td>31</td></tr><tr><td>Limite de la courbe NR 50 (dB)</td><td>66</td><td>59</td><td>54</td><td>50</td><td>47</td><td>45</td><td>44</td></tr></tbody></table>'
    },
    {
      titre: 'Document 9. Moteurs des ventilateurs de la pompe à chaleur',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 172" role="img" aria-labelledby="gc20-mot-t gc20-mot-d">
          <title id="gc20-mot-t">Couplages A et B</title>
          <desc id="gc20-mot-d">Dans le couplage A, les trois enroulements ont une extrémité commune au centre. Dans le couplage B, les trois enroulements forment une boucle fermée et chaque sommet est relié à une phase.</desc>
          <path class="trait" d="M90 84L90 73M90 41L90 30"/><path class="point" d="M84 73L84 41L96 41L96 73Z"/><path class="trait" d="M90 84L77.7 93.3M52.3 112.7L40 122"/><path class="point" d="M81.4 98.1L55.9 117.5L48.6 107.9L74.1 88.5Z"/><path class="trait" d="M90 84L102.3 93.3M127.7 112.7L140 122"/><path class="point" d="M105.9 88.5L131.4 107.9L124.1 117.5L98.6 98.1Z"/><circle class="point" cx="90" cy="84" r="3"/>
          <text class="texte" x="100" y="28" font-size="13">L1</text><text class="texte" x="24" y="140" font-size="13">L2</text><text class="texte" x="146" y="140" font-size="13">L3</text>
          <text class="texte" x="90" y="162" font-size="13" text-anchor="middle">Couplage A</text>
          <path class="trait" d="M270 34L251.4 64.4M234.6 91.6L216 122"/><path class="point" d="M256.5 67.5L239.7 94.8L229.5 88.5L246.3 61.2Z"/><path class="trait" d="M216 122L254 122M286 122L324 122"/><path class="point" d="M254 116L286 116L286 128L254 128Z"/><path class="trait" d="M324 122L305.4 91.6M288.6 64.4L270 34"/><path class="point" d="M300.3 94.8L283.5 67.5L293.7 61.2L310.5 88.5Z"/>
          <circle class="point" cx="270" cy="34" r="3"/><circle class="point" cx="216" cy="122" r="3"/><circle class="point" cx="324" cy="122" r="3"/>
          <text class="texte" x="280" y="30" font-size="13">L1</text><text class="texte" x="194" y="140" font-size="13">L2</text><text class="texte" x="332" y="140" font-size="13">L3</text>
          <text class="texte" x="270" y="162" font-size="13" text-anchor="middle">Couplage B</text>
        </svg><figcaption>Le même réseau 400 V alimente les moteurs dans les deux cas.</figcaption></figure><table><thead><tr><th>Couplage</th><th>Vitesse</th><th>Réglage d'usine</th></tr></thead><tbody><tr><td>A</td><td>500 tr/min</td><td>oui</td></tr><tr><td>B</td><td>750 tr/min</td><td>non</td></tr></tbody></table><p>Le départ des ventilateurs est protégé par l'appareil QG1. Il a un déclencheur thermique réglable et un déclencheur magnétique.</p>`
    }
  ],
  parties: [
    {
      titre: 'Découverte du projet et réglementation',
      intro: 'Tu prends connaissance du dossier, puis tu compares deux solutions : des ventilo-convecteurs ou des panneaux rayonnants.',
      questions: [
        {
          enonce: 'Le dossier de consultation contient les plans, les clauses administratives (CCAG et CCAP) et les clauses techniques (CCTP).<br/><br/><strong>Nomme la pièce qui manque pour que les entreprises puissent chiffrer leur offre. Explique la différence entre l\'offre la moins-disante et la mieux-disante.</strong>',
          points: 0.5,
          correction: [
            'Il manque la <strong>DPGF</strong>, la décomposition du prix global et forfaitaire. C\'est le cadre où l\'entreprise indique ses prix, poste par poste.',
            'Moins-disant : l\'entreprise qui propose le prix le plus bas.',
            'Mieux-disant : l\'entreprise qui propose la meilleure offre selon plusieurs critères, comme le prix, la qualité technique, le délai et le service après la vente.'
          ]
        },
        {
          enonce: '<strong>Présente dans un tableau les équipements du bâtiment qui assurent la production, la distribution, l\'émission et la ventilation.</strong>',
          documents: [0],
          points: 1,
          correction: [
            '<table><thead><tr><th>Fonction</th><th>Équipements</th></tr></thead><tbody><tr><td>Production</td><td>Pompe à chaleur air/eau réversible, réchauffeurs électriques en appoint</td></tr><tr><td>Distribution</td><td>Six zones avec chacune une pompe double, plus un départ vers les centrales d\'air</td></tr><tr><td>Émission</td><td>Panneaux rayonnants dans les bureaux, centrale d\'air de la salle de conférence</td></tr><tr><td>Ventilation</td><td>Deux centrales double flux avec roue de récupération, deux ventilations simple flux A et B</td></tr></tbody></table>'
          ]
        },
        {
          enonce: '<strong>Relève les régimes de température d\'eau en hiver et en été pour la pompe à chaleur, les panneaux et les centrales d\'air. Dis si l\'on peut chauffer une zone et en rafraîchir une autre en même temps.</strong>',
          documents: [1],
          points: 0.75,
          correction: [
            '<table><thead><tr><th>Équipement</th><th>Hiver</th><th>Été</th></tr></thead><tbody><tr><td>Pompe à chaleur</td><td>35 °C / 30 °C</td><td>7 °C / 12 °C</td></tr><tr><td>Panneaux rayonnants</td><td>35 °C / 33 °C</td><td>15 °C / 18 °C</td></tr><tr><td>Centrales d\'air</td><td>35 °C / 30 °C</td><td>7 °C / 12 °C</td></tr></tbody></table>',
            'Non. Il n\'y a qu\'un aller et un retour, communs à toutes les zones. L\'eau y est chaude ou froide selon la saison : c\'est un réseau deux tubes en change-over.'
          ]
        },
        {
          enonce: '<strong>Donne le montage de la vanne à trois voies des panneaux et la grandeur qu\'elle fait varier. Compare avec le départ des centrales d\'air : que fait-on varier et avec quels éléments ?</strong>',
          documents: [1],
          points: 1,
          correction: [
            'Départ des panneaux : la vanne est montée en <strong>mélange</strong>. Elle mélange l\'eau de la pompe à chaleur et une partie du retour. Le débit dans le circuit est presque constant et c\'est la <strong>température</strong> de départ qui varie.',
            'Départ des centrales d\'air : il n\'y a pas de vanne à trois voies. L\'eau arrive à la température de production et c\'est le <strong>débit</strong> qui varie. Les vannes deux voies des batteries se ferment ou s\'ouvrent, et la pompe à vitesse variable adapte sa vitesse.'
          ]
        },
        {
          enonce: '<strong>Nomme les éléments 1 et 2, donne leur rôle et explique l\'intérêt des deux petites vannes placées de part et d\'autre de l\'élément 2.</strong> L\'élément 1 comprend deux moteurs.',
          documents: [1],
          points: 0.5,
          correction: [
            '1 : pompe double. Elle fait circuler l\'eau du circuit primaire. Un moteur fonctionne et l\'autre est en secours, avec une permutation régulière.',
            '2 : manomètre. Il mesure la pression avant et après la pompe.',
            'On ouvre une seule vanne à la fois : le même manomètre lit la pression de refoulement, puis celle d\'aspiration. La différence donne la hauteur manométrique, donc le débit avec la courbe de la pompe. Avec un seul appareil, l\'imprécision du manomètre s\'annule en grande partie.'
          ]
        },
        {
          enonce: '<strong>Explique le rôle de la batterie 3 et celui de la roue de récupération dans une centrale d\'air. Indique ensuite à quoi sert la ventilation A et calcule son débit total.</strong>',
          documents: [0, 1],
          points: 0.75,
          correction: [
            'Batterie 3 : elle reçoit de l\'eau chaude l\'hiver et de l\'eau glacée l\'été. Elle amène l\'air neuf à 19 °C en hiver et 26 °C en été.',
            'Roue : elle récupère l\'énergie de l\'air extrait et la transmet à l\'air neuf. La batterie a moins de puissance à fournir.',
            'La ventilation A extrait l\'air des locaux à pollution spécifique, comme les sanitaires. Elle évacue les odeurs et l\'humidité.',
            '$$\\begin{aligned} q_v &= 3 \\times 360 + 260 \\\\[8pt] q_v &= 1\\,340\\ \\text{m³/h} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Première solution : 250 ventilo-convecteurs. L\'étude thermique donne une consommation d\'énergie primaire, notée Cep, de 115 kWh/m² par an. Le maximum autorisé est de 110 kWh/m² par an.<br/><br/>Chaque ventilateur absorbe 30 W pendant 3 000 h par an. 1 kWh d\'électricité compte pour 2,58 kWh d\'énergie primaire.<br/><br/><strong>Dis si cette solution est conforme, puis calcule la part des ventilateurs dans le Cep.</strong>',
          points: 0.75,
          correction: [
            '115 est supérieur à 110 : la solution n\'est pas conforme.',
            'Électricité consommée : $$\\begin{aligned} E &= 250 \\times 0{,}030 \\times 3\\,000 \\\\[8pt] E &= 22\\,500\\ \\text{kWh par an} \\end{aligned}$$',
            'Énergie primaire : $$\\begin{aligned} E_p &= 22\\,500 \\times 2{,}58 \\\\[8pt] E_p &= 58\\,050\\ \\text{kWh par an} \\end{aligned}$$',
            'Par mètre carré : $$\\begin{aligned} e_p &= \\dfrac{58\\,050}{6\\,288} = 9{,}2\\ \\text{kWh/m² par an} \\end{aligned}$$',
            'Les ventilateurs représentent 9,2 kWh/m² par an, soit 8 % du Cep.'
          ]
        },
        {
          enonce: 'Deuxième solution : des panneaux rayonnants, sans ventilateur. On économise 9,2 kWh/m² par an sur les ventilateurs. Les pompes consomment 1,5 kWh/m² de plus, et la régulation plus fine fait gagner 0,7 kWh/m².<br/><br/><strong>Calcule le nouveau Cep et conclus. Donne un autre avantage des panneaux pour les occupants.</strong>',
          points: 0.75,
          correction: [
            '$$\\begin{aligned} Cep &= 115 - 9{,}2 + 1{,}5 - 0{,}7 \\\\[8pt] Cep &= 106{,}6\\ \\text{kWh/m² par an} \\end{aligned}$$',
            '106,6 est inférieur à 110 : la solution avec panneaux est conforme pour ce critère.',
            'Autre avantage : les panneaux ne font pas de bruit et ne créent pas de courant d\'air. Ils ont aussi très peu d\'entretien, sans filtre à nettoyer.'
          ]
        }
      ]
    },
    {
      titre: 'Panneaux rayonnants',
      intro: 'Le régime d\'eau est de 35 °C / 33 °C en hiver et de 15 °C / 18 °C en été.',
      questions: [
        {
          enonce: '<strong>Explique le rôle de la tôle d\'aluminium et celui de l\'isolant, puis le fonctionnement du panneau en hiver et en été.</strong>',
          documents: [2],
          points: 0.75,
          correction: [
            'La tôle d\'aluminium conduit bien la chaleur. Elle répartit la chaleur des tubes sur toute la surface et l\'échange avec la pièce.',
            'L\'isolant limite les échanges vers le faux plafond. Presque toute la puissance va vers la pièce.',
            'L\'hiver, l\'eau chaude chauffe la tôle, qui émet surtout par rayonnement vers les personnes, le sol et les meubles. L\'été, l\'eau froide rafraîchit la tôle : elle absorbe le rayonnement des surfaces plus chaudes et rafraîchit l\'air par convection.'
          ]
        },
        {
          enonce: '<strong>Indique comment les panneaux sont raccordés entre eux, puis donne le nombre de vannes et de régulateurs pour un bureau ouvert de 10 panneaux.</strong>',
          documents: [2],
          points: 0.5,
          correction: [
            'Les panneaux sont raccordés deux par deux en série, après une vanne deux voies. Les groupes de deux panneaux sont montés en parallèle entre l\'aller et le retour.',
            '$$\\begin{aligned} N &= \\dfrac{10}{2} = 5 \\end{aligned}$$Il faut 5 vannes et 5 régulateurs. Une seule sonde de température d\'ambiance suffit pour la zone.'
          ]
        },
        {
          enonce: 'Les déperditions d\'une zone avec 4 panneaux sont de 850 W en hiver.<br/><br/><strong>Calcule la puissance de chauffage d\'un panneau, puis vérifie que l\'installation est suffisante.</strong>',
          documents: [2],
          points: 1,
          correction: [
            'Écart entre l\'eau et la pièce : $$\\begin{aligned} \\theta_{moy} &= \\dfrac{35 + 33}{2} = 34\\ \\text{°C} \\\\[8pt] \\Delta T &= 34 - 19 = 15\\ \\text{°C} \\end{aligned}$$',
            'Le tableau donne 76 W par mètre pour un écart de 15 °C.',
            '$$\\begin{aligned} P_1 &= 76 \\times 3 = 228\\ \\text{W} \\\\[8pt] P_4 &= 4 \\times 228 = 912\\ \\text{W} \\end{aligned}$$',
            '912 W est supérieur à 850 W : la puissance est suffisante, avec une marge de 7 %.'
          ]
        },
        {
          enonce: 'En été, la surface des panneaux peut descendre à 15 °C. L\'air de la pièce a la même humidité absolue que l\'air extérieur.<br/><br/><strong>Détermine la température de rosée de l\'air de la pièce et conclus sur le risque de condensation.</strong>',
          documents: [3],
          points: 0.75,
          correction: [
            'L\'air extérieur contient 9,8 g/kg. Dans le tableau, l\'air saturé contient 9,3 g/kg à 13 °C et 10,0 g/kg à 14 °C.',
            '$$\\begin{aligned} \\theta_r &= 13 + \\dfrac{9{,}8 - 9{,}3}{10{,}0 - 9{,}3} \\\\[8pt] \\theta_r &= 13{,}7\\ \\text{°C} \\end{aligned}$$',
            'La surface à 15 °C est plus chaude que la température de rosée : il n\'y a pas de condensation. La marge n\'est que de 1,3 °C, et les personnes présentes apportent de l\'humidité.'
          ]
        },
        {
          enonce: 'Dans une petite salle de réunion, l\'air se stabilise à 26 °C et 60 % d\'humidité relative.<br/><br/><strong>Montre que les panneaux à 15 °C condensent, puis propose deux solutions.</strong>',
          documents: [3],
          points: 0.75,
          correction: [
            'L\'air de la salle contient 12,6 g/kg. L\'air saturé contient 12,1 g/kg à 17 °C et 12,9 g/kg à 18 °C.',
            '$$\\begin{aligned} \\theta_r &= 17 + \\dfrac{12{,}6 - 12{,}1}{12{,}9 - 12{,}1} \\\\[8pt] \\theta_r &= 17{,}6\\ \\text{°C} \\end{aligned}$$',
            'La surface à 15 °C est plus froide que la température de rosée : l\'eau se condense sur les panneaux.',
            'Solution 1 : augmenter le débit d\'air neuf dans la salle, ou souffler de l\'air déshumidifié, pour évacuer l\'humidité.',
            'Solution 2 : couper l\'eau froide avec une sonde d\'humidité, ou relever la température de l\'eau au-dessus de 17,6 °C. On perd alors en puissance de rafraîchissement.'
          ]
        }
      ]
    },
    {
      titre: 'Régulation de l\'eau et des bureaux',
      intro: 'La température de départ est réglée par zone avec une vanne à trois voies. Chaque groupe de deux panneaux a ensuite sa propre vanne.',
      questions: [
        {
          enonce: 'En hiver, l\'eau part à 35 °C quand il fait −11 °C dehors, et à 20 °C quand il fait 18 °C.<br/><br/><strong>Trace la loi d\'eau et calcule la température de départ quand il fait 5 °C.</strong>',
          points: 1,
          correction: [
            `<figure class="al-figure"><svg viewBox="0 0 360 250" role="img" aria-labelledby="gc20-loi-t gc20-loi-d">
                <title id="gc20-loi-t">Loi d'eau en hiver</title>
                <desc id="gc20-loi-d">La température de départ vaut 35 °C pour −11 °C dehors et 20 °C pour 18 °C dehors. Elle vaut 26,7 °C pour 5 °C dehors.</desc>
                <path class="axe" d="M44 20V206H352"/>
                <path class="axe" d="M69.2 206v4"/>
                <text class="texte-doux" x="69.2" y="224" font-size="13" text-anchor="middle">−11</text>
                <path class="axe" d="M119.5 206v4"/>
                <text class="texte-doux" x="119.5" y="224" font-size="13" text-anchor="middle">−5</text>
                <path class="axe" d="M161.4 206v4"/>
                <text class="texte-doux" x="161.4" y="224" font-size="13" text-anchor="middle">0</text>
                <path class="axe" d="M203.4 206v4"/>
                <text class="texte-doux" x="203.4" y="224" font-size="13" text-anchor="middle">5</text>
                <path class="axe" d="M245.3 206v4"/>
                <text class="texte-doux" x="245.3" y="224" font-size="13" text-anchor="middle">10</text>
                <path class="axe" d="M312.4 206v4"/>
                <text class="texte-doux" x="312.4" y="224" font-size="13" text-anchor="middle">18</text>
                <path class="axe" d="M44 167.7h-4"/>
                <text class="texte-doux" x="37" y="172.2" font-size="13" text-anchor="end">20</text>
                <path class="axe" d="M44 129.5h-4"/>
                <text class="texte-doux" x="37" y="134" font-size="13" text-anchor="end">25</text>
                <path class="axe" d="M44 91.2h-4"/>
                <text class="texte-doux" x="37" y="95.7" font-size="13" text-anchor="end">30</text>
                <path class="axe" d="M44 53h-4"/>
                <text class="texte-doux" x="37" y="57.5" font-size="13" text-anchor="end">35</text>
                <text class="texte-doux" x="4" y="14" font-size="13">Départ (°C)</text>
                <text class="texte-doux" x="350" y="243" font-size="13" text-anchor="end">Température extérieure (°C)</text>
                <path class="pointille" d="M203.4 206V116.5H44M69.2 206V53M312.4 206V167.7"/>
                <path class="chaud" d="M69.2 53L312.4 167.7"/>
                <circle class="point" cx="69.2" cy="53" r="4"/>
                <circle class="point" cx="312.4" cy="167.7" r="4"/>
                <circle class="point" cx="203.4" cy="116.5" r="4"/>
                <text class="texte" x="211.4" y="110.5" font-size="13">26,7 °C</text>
              </svg><figcaption>Plus il fait froid dehors, plus l'eau part chaude.</figcaption></figure>`,
            'Pente de la droite : $$\\begin{aligned} a &= \\dfrac{20 - 35}{18 - (-11)} \\\\[8pt] a &= \\dfrac{-15}{29} = -0{,}517 \\end{aligned}$$',
            'Température de départ : $$\\begin{aligned} \\theta_d &= 35 - 0{,}517 \\times (5 - (-11)) \\\\[8pt] \\theta_d &= 35 - 8{,}3 = 26{,}7\\ \\text{°C} \\end{aligned}$$',
            'Quand il fait 5 °C, l\'eau doit partir à environ 27 °C.'
          ]
        },
        {
          enonce: '<strong>Explique pourquoi une loi d\'eau n\'est pas adaptée en été, puis indique le rôle de la vanne à trois voies dans cette saison.</strong>',
          documents: [1],
          points: 0.5,
          correction: [
            'En hiver, les besoins dépendent surtout de l\'écart avec la température extérieure. En été, les apports viennent surtout du soleil, des personnes, des ordinateurs et de l\'éclairage. Ils ne suivent pas la température extérieure.',
            'En été, la vanne à trois voies maintient une température de départ constante de 15 °C. Elle mélange l\'eau à 7 °C avec le retour des panneaux. Elle évite ainsi d\'envoyer une eau trop froide, qui provoquerait de la condensation.'
          ]
        },
        {
          enonce: '<strong>Lis l\'ouverture de la vanne pour un départ à 15 °C. Calcule ensuite la part d\'eau à 7 °C dans le mélange. Explique enfin ce que fait la vanne si l\'eau revient des panneaux à 20 °C au lieu de 18 °C.</strong>',
          documents: [4, 1],
          points: 1,
          correction: [
            'Sur la courbe, 15 °C correspond à une ouverture d\'environ 15 %.',
            'Bilan du mélange, avec $x$ la part d\'eau à 7 °C : $$\\begin{aligned} 15 &= x \\times 7 + (1 - x) \\times 18 \\\\[8pt] x &= \\dfrac{18 - 15}{18 - 7} = 0{,}27 \\end{aligned}$$',
            '27 % du débit vient de la pompe à chaleur. Cette part est plus grande que l\'ouverture lue, car le débit n\'est pas proportionnel à l\'ouverture de la vanne.',
            'Avec un retour à 20 °C : $$\\begin{aligned} x &= \\dfrac{20 - 15}{20 - 7} = 0{,}38 \\end{aligned}$$Il faut 38 % d\'eau à 7 °C. Le régulateur ouvre davantage la vanne pour garder un départ à 15 °C.'
          ]
        },
        {
          enonce: '<strong>Indique si la vanne des panneaux est ouverte ou fermée dans chacun des cas suivants : en mode froid à 31, 29, 27 et 24 °C, puis en mode chaud à 17 °C. Présente un tableau pour l\'inoccupation, la veille et l\'occupation. Explique l\'intérêt de ces trois consignes.</strong>',
          documents: [5],
          points: 1,
          correction: [
            '<table><thead><tr><th>Mode et température de la pièce</th><th>Inoccupation</th><th>Veille</th><th>Occupation</th></tr></thead><tbody><tr><td>Froid, 31 °C</td><td>Ouverte</td><td>Ouverte</td><td>Ouverte</td></tr><tr><td>Froid, 29 °C</td><td>Fermée</td><td>Ouverte</td><td>Ouverte</td></tr><tr><td>Froid, 27 °C</td><td>Fermée</td><td>Fermée</td><td>Ouverte</td></tr><tr><td>Froid, 24 °C</td><td>Fermée</td><td>Fermée</td><td>Fermée</td></tr><tr><td>Chaud, 17 °C</td><td>Fermée</td><td>Ouverte</td><td>Ouverte</td></tr></tbody></table>',
            'Exemple en mode froid et en veille : la consigne est de 28 °C. La vanne s\'ouvre à 28,5 °C et se ferme à 27,5 °C. À 29 °C, elle est ouverte.',
            'Les consignes s\'écartent quand le bureau est vide : on chauffe et on rafraîchit moins, donc on économise de l\'énergie. En veille, le confort revient vite à l\'arrivée d\'une personne.'
          ]
        },
        {
          enonce: 'Une sonde d\'humidité commande la vanne deux voies en été, en tout ou rien. Consigne : 85 % d\'humidité relative. Hystérésis : 10 %, centrée sur la consigne.<br/><br/><strong>Trace le graphe de fonctionnement et indique l\'endroit où placer cette sonde.</strong>',
          points: 1,
          correction: [
            'Seuils : $$\\begin{aligned} 85 + \\dfrac{10}{2} &= 90\\ \\% \\\\[8pt] 85 - \\dfrac{10}{2} &= 80\\ \\% \\end{aligned}$$',
            `<figure class="al-figure"><svg viewBox="0 0 360 210" role="img" aria-labelledby="gc20-hr-t gc20-hr-d">
                <title id="gc20-hr-t">Action de la sonde d'humidité sur la vanne</title>
                <desc id="gc20-hr-d">En montée, la vanne se ferme à 90 % d'humidité. En descente, elle est de nouveau autorisée à 80 %.</desc>
                <path class="axe" d="M72 20V166H352"/>
                <path class="axe" d="M72 166v4"/>
                <text class="texte-doux" x="72" y="184" font-size="13" text-anchor="middle">70</text>
                <path class="axe" d="M163.3 166v4"/>
                <text class="texte-doux" x="163.3" y="184" font-size="13" text-anchor="middle">80</text>
                <path class="axe" d="M209 166v4"/>
                <text class="texte-doux" x="209" y="184" font-size="13" text-anchor="middle">85</text>
                <path class="axe" d="M254.7 166v4"/>
                <text class="texte-doux" x="254.7" y="184" font-size="13" text-anchor="middle">90</text>
                <path class="axe" d="M346 166v4"/>
                <text class="texte-doux" x="346" y="184" font-size="13" text-anchor="middle">100</text>
                <path class="axe" d="M72 166h-4"/>
                <text class="texte-doux" x="65" y="170.5" font-size="13" text-anchor="end">Fermée</text>
                <path class="axe" d="M72 57.2h-4"/>
                <text class="texte-doux" x="65" y="61.7" font-size="13" text-anchor="end">Autorisée</text>
                <text class="texte-doux" x="0" y="14" font-size="13">Vanne</text>
                <text class="texte-doux" x="350" y="203" font-size="13" text-anchor="end">Humidité relative (%)</text>
                <path class="trait" d="M72 57.2L254.7 57.2L254.7 163.8"/>
                <path class="trait" d="M346 163.8L163.3 163.8L163.3 57.2"/>
                <path class="trait" d="M258.7 107.6L254.7 114.6L250.7 107.6"/>
                <path class="trait" d="M159.3 115.6L163.3 108.6L167.3 115.6"/>
                <path class="trait" d="M205 53.2L212 57.2L205 61.2"/>
                <path class="trait" d="M213 167.8L206 163.8L213 159.8"/>
              </svg><figcaption>La vanne se ferme à 90 % en montée. Elle est de nouveau autorisée à 80 % en descente.</figcaption></figure>`,
            'Il faut placer la sonde contre le premier panneau, près de l\'arrivée d\'eau. C\'est l\'endroit le plus froid : l\'air y est le plus proche de la saturation et la condensation y commencerait en premier.'
          ]
        },
        {
          enonce: '<strong>Établis le bilan des points d\'un régulateur : entrées tout ou rien, entrées analogiques, sorties tout ou rien et sorties analogiques.</strong>',
          documents: [5],
          points: 0.75,
          correction: [
            '<table><thead><tr><th>Voie</th><th>Points</th><th>Nombre</th></tr></thead><tbody><tr><td>Entrée tout ou rien</td><td>Détecteur de présence</td><td>1</td></tr><tr><td>Entrées analogiques</td><td>Température d\'ambiance, humidité près du panneau, température près du panneau, luminosité</td><td>4</td></tr><tr><td>Sorties tout ou rien</td><td>Vanne deux voies, éclairage</td><td>2</td></tr><tr><td>Sortie analogique</td><td>Aucune</td><td>0</td></tr></tbody></table>'
          ]
        }
      ]
    },
    {
      titre: 'Choix de la pompe à chaleur',
      intro: 'La pompe à chaleur retenue est comparée à un modèle concurrent, plus performant.',
      questions: [
        {
          enonce: 'La pompe à chaleur ne doit pas dépasser la courbe NR 50.<br/><br/><strong>Vérifie que cette exigence est respectée et donne la fréquence la plus critique.</strong>',
          documents: [7],
          points: 0.5,
          correction: [
            '<table><thead><tr><th>Fréquence (Hz)</th><th>Marge (dB)</th></tr></thead><tbody><tr><td>125</td><td>16</td></tr><tr><td>250</td><td>10</td></tr><tr><td>500</td><td>6</td></tr><tr><td>1 000</td><td>4</td></tr><tr><td>2 000</td><td>6</td></tr><tr><td>4 000</td><td>9</td></tr><tr><td>8 000</td><td>13</td></tr></tbody></table>',
            'Le niveau de la machine est inférieur à la limite pour toutes les fréquences : l\'exigence est respectée. La fréquence la plus critique est 1 000 Hz, avec une marge de 4 dB.'
          ]
        },
        {
          enonce: '<strong>Vérifie par le calcul le débit d\'eau en mode froid, puis calcule le COP en mode chaud pour de l\'eau à 35 °C.</strong> Prends $c = 4{,}18\\ \\text{kJ/(kg·K)}$ et $\\rho = 1\\,000\\ \\text{kg/m³}$.',
          documents: [6],
          points: 0.75,
          correction: [
            '$$\\begin{aligned} q_m &= \\dfrac{P_0}{c \\times \\Delta\\theta} = \\dfrac{322}{4{,}18 \\times 5} \\\\[8pt] q_m &= 15{,}4\\ \\text{kg/s} \\\\[8pt] q_v &= \\dfrac{15{,}4 \\times 3\\,600}{1\\,000} = 55{,}4\\ \\text{m³/h} \\end{aligned}$$Le débit annoncé est correct.',
            '$$\\begin{aligned} COP &= \\dfrac{P_c}{P_a} = \\dfrac{346}{91} \\\\[8pt] COP &= 3{,}8 \\end{aligned}$$Pour 1 kWh d\'électricité, la pompe à chaleur fournit 3,8 kWh de chaleur. L\'eau à basse température des panneaux est favorable au COP.'
          ]
        },
        {
          enonce: '<strong>Calcule l\'EER pour chaque charge, puis l\'ESEER de la machine.</strong>',
          documents: [6],
          points: 1,
          correction: [
            '<table><thead><tr><th>Charge</th><th>EER</th><th>Part de la saison</th><th>Produit</th></tr></thead><tbody><tr><td>100 %</td><td>322 ÷ 112 = 2,88</td><td>0,03</td><td>0,086</td></tr><tr><td>75 %</td><td>343 ÷ 103 = 3,33</td><td>0,33</td><td>1,099</td></tr><tr><td>50 %</td><td>362 ÷ 95 = 3,81</td><td>0,41</td><td>1,562</td></tr><tr><td>25 %</td><td>415 ÷ 69 = 6,01</td><td>0,23</td><td>1,383</td></tr></tbody></table>',
            '$$\\begin{aligned} ESEER &= 0{,}086 + 1{,}099 \\\\[8pt] &\\quad + 1{,}562 + 1{,}383 \\\\[8pt] ESEER &= 4{,}13 \\end{aligned}$$',
            'L\'ESEER est d\'environ 4,1. Il est bien plus élevé que l\'EER à pleine charge, car la machine fonctionne la plupart du temps à charge réduite, avec un air extérieur moins chaud.'
          ]
        },
        {
          enonce: 'Les besoins moyens de froid sont de 150 kW, pendant 12 heures par jour et 180 jours par an. On prend un ESEER de 4,1 et un prix de l\'électricité de 0,15 € par kWh.<br/><br/><strong>Calcule la consommation annuelle d\'électricité et son coût.</strong>',
          points: 0.75,
          correction: [
            'Énergie frigorifique : $$\\begin{aligned} E_f &= 150 \\times 12 \\times 180 \\\\[8pt] E_f &= 324\\,000\\ \\text{kWh} \\end{aligned}$$',
            'Électricité consommée : $$\\begin{aligned} E_e &= \\dfrac{324\\,000}{4{,}1} \\approx 79\\,024\\ \\text{kWh} \\end{aligned}$$',
            'Coût annuel : $$\\begin{aligned} C &= 79\\,024 \\times 0{,}15 \\\\[8pt] C &\\approx 11\\,854\\ \\text{€} \\end{aligned}$$',
            'Le rafraîchissement coûte environ 11 850 € par an.'
          ]
        },
        {
          enonce: 'Le modèle retenu coûte 151 500 €, avec une remise de 5 %. Le modèle concurrent coûte 149 500 €, sans remise. Il ferait économiser 445 € d\'énergie par an. Le client veut un retour en 10 ans au plus.<br/><br/><strong>Calcule le temps de retour du modèle concurrent et conclus.</strong>',
          points: 0.75,
          correction: [
            'Prix du modèle retenu après remise : $$\\begin{aligned} C_1 &= 151\\,500 \\times 0{,}95 \\\\[8pt] C_1 &= 143\\,925\\ \\text{€} \\end{aligned}$$',
            'Surcoût du modèle concurrent : $$\\begin{aligned} \\Delta C &= 149\\,500 - 143\\,925 \\\\[8pt] \\Delta C &= 5\\,575\\ \\text{€} \\end{aligned}$$',
            'Temps de retour : $$\\begin{aligned} t &= \\dfrac{5\\,575}{445} = 12{,}5\\ \\text{ans} \\end{aligned}$$',
            '12,5 ans dépasse la limite de 10 ans : on garde le modèle retenu au départ.'
          ]
        },
        {
          enonce: '<strong>Nomme l\'appareil QG1 et donne ses fonctions.</strong>',
          documents: [8],
          points: 0.5,
          correction: [
            'C\'est un <strong>disjoncteur-moteur magnétothermique</strong>.',
            'Le déclencheur thermique protège les moteurs contre les surcharges. Le déclencheur magnétique protège le circuit contre les courts-circuits. L\'appareil permet aussi de couper l\'alimentation du départ.'
          ]
        },
        {
          enonce: '<strong>Nomme les couplages A et B et indique celui réglé en usine. Donne trois conséquences du passage au couplage B sur le fonctionnement de la pompe à chaleur.</strong>',
          documents: [8],
          points: 0.75,
          correction: [
            'A est le couplage <strong>étoile</strong>, réglé en usine. B est le couplage <strong>triangle</strong>.',
            'En triangle, chaque enroulement reçoit une tension plus élevée. Les ventilateurs passent de 500 à 750 tr/min et leurs moteurs consomment plus.',
            'Le débit d\'air augmente, donc l\'échange avec l\'air extérieur est meilleur.',
            'En mode froid, la pression de condensation baisse : le compresseur travaille un peu moins.',
            'Le bruit augmente. Il faut vérifier de nouveau le respect de la courbe NR 50.'
          ]
        }
      ]
    }
  ]
});
