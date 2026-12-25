/* =========================================================
   Spark Learning – data/sujets/gc-sujet-2017.js
   Sujet d'entraînement de génie climatique : Lycée à très basse consommation
   Règles de contenu : docs/guide-contenu-al.md
   ========================================================= */

window.SUJETS.push({
  id: 'gc-sujet-2017',
  subject: 'fed',
  title: 'Lycée à très basse consommation',
  resume: 'Bâti, pompe à chaleur géothermique, commande des pompes, traitement d\'air et eau chaude solaire d\'un lycée neuf.',
  source: 'D\'après le sujet de BTS FED, session 2017',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées. Ce sujet suit les règles en vigueur à l\'époque de la session.',
  presentation: 'Un lycée de 1 600 élèves a été construit dans le sud de la France. Le maître d\'ouvrage voulait un bâtiment à très basse consommation : pas plus de 10 kWh/m² par an d\'énergie finale pour le chauffage.<br/><br/>Pour y arriver, le bâtiment est très isolé et la ventilation double flux récupère la chaleur de l\'air extrait. Une pompe à chaleur eau/eau réversible, reliée à des sondes géothermiques, chauffe le lycée l\'hiver et le rafraîchit l\'été. Une chaudière gaz à condensation la complète et la secourt.<br/><br/>L\'eau chaude sanitaire de l\'internat, de la cuisine et des vestiaires est préchauffée par des capteurs solaires.',
  documents: [
    {
      titre: 'Document 1. Composition des murs extérieurs',
      html: '<table><thead><tr><th>Couche, de l\'extérieur vers l\'intérieur</th><th>Épaisseur</th><th>Donnée thermique</th></tr></thead><tbody><tr><td>Voile de béton</td><td>18 cm</td><td>λ = 2 W/(m·K)</td></tr><tr><td>Laine de verre</td><td>16 cm</td><td>λ = 0,032 W/(m·K)</td></tr><tr><td>Lame d\'air</td><td></td><td>R = 0,25 m²·K/W</td></tr><tr><td>Plaque de gypse</td><td>1,25 cm</td><td>λ = 0,32 W/(m·K)</td></tr><tr><td>Échanges superficiels</td><td></td><td>Rsi + Rse = 0,17 m²·K/W</td></tr></tbody></table>'
    },
    {
      titre: 'Document 2. Liaison entre un mur extérieur et un plancher intermédiaire',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 250" role="img" aria-labelledby="gc17-pont-t gc17-pont-d">
          <title id="gc17-pont-t">Coupe de la liaison mur et plancher</title>
          <desc id="gc17-pont-d">Le mur de façade en béton est à gauche. L'isolant intérieur est interrompu par le plancher. Un élément repéré 4, traversé par des aciers, sépare le béton du plancher du béton de la façade.</desc>
          <path class="trait" d="M60 22V236M110 22V236"/>
          <path class="trait-doux" d="M150 22V104M150 146V236"/>
          <path class="trait-doux" d="M162 22V104M162 146V236"/>
          <path class="trait-doux" d="M112 22L148 32L112 42L148 52L112 62L148 72L112 82L148 92L112 102L148 104"/><path class="trait-doux" d="M112 146L148 156L112 166L148 176L112 186L148 196L112 206L148 216L112 226L148 236"/>
          <path class="trait" d="M150 104H345M150 146H345M110 104H150M110 146H150M150 104V146"/>
          <path class="chaud" d="M80 114H250M80 136H250M80 114V136"/>
          <circle class="point" cx="85" cy="50" r="10"/><text class="texte" x="85" y="54.5" font-size="13" text-anchor="middle">1</text><circle class="point" cx="130" cy="62" r="10"/><text class="texte" x="130" y="66.5" font-size="13" text-anchor="middle">2</text><circle class="point" cx="290" cy="125" r="10"/><text class="texte" x="290" y="129.5" font-size="13" text-anchor="middle">3</text><circle class="point" cx="130" cy="125" r="10"/><text class="texte" x="130" y="129.5" font-size="13" text-anchor="middle">4</text>
          <text class="texte-doux" x="0" y="50" font-size="13">Extérieur</text>
          <text class="texte-doux" x="230" y="50" font-size="13">Intérieur</text>
          <text class="texte-doux" x="200" y="170" font-size="13">Aciers de liaison</text>
          <path class="trait-doux" d="M215 156V139"/>
        </svg><figcaption>1 : voile de béton. 2 : laine de verre. 3 : plancher en béton. 4 : élément posé en bout de plancher, sur toute la périphérie du bâtiment.</figcaption></figure>`
    },
    {
      titre: 'Document 3. Température simulée d\'une salle de classe, début janvier',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 250" role="img" aria-labelledby="gc17-std-t gc17-std-d">
          <title id="gc17-std-t">Température d'une salle de classe sur dix jours</title>
          <desc id="gc17-std-d">La température vaut 15 °C pendant les vacances. Elle monte à 17 °C le dimanche, veille de la reprise. Les jours de cours, elle vaut 19 °C le jour et 17 °C la nuit. Le week-end suivant, elle descend lentement jusqu'à 16 °C.</desc>
          <path class="axe" d="M44 20V206H352"/>
          <path class="axe" d="M59.1 206v4"/>
          <text class="texte-doux" x="59.1" y="224" font-size="13" text-anchor="middle">S</text>
          <path class="axe" d="M89.3 206v4"/>
          <text class="texte-doux" x="89.3" y="224" font-size="13" text-anchor="middle">D</text>
          <path class="axe" d="M119.5 206v4"/>
          <text class="texte-doux" x="119.5" y="224" font-size="13" text-anchor="middle">L</text>
          <path class="axe" d="M149.7 206v4"/>
          <text class="texte-doux" x="149.7" y="224" font-size="13" text-anchor="middle">M</text>
          <path class="axe" d="M179.9 206v4"/>
          <text class="texte-doux" x="179.9" y="224" font-size="13" text-anchor="middle">M</text>
          <path class="axe" d="M210.1 206v4"/>
          <text class="texte-doux" x="210.1" y="224" font-size="13" text-anchor="middle">J</text>
          <path class="axe" d="M240.3 206v4"/>
          <text class="texte-doux" x="240.3" y="224" font-size="13" text-anchor="middle">V</text>
          <path class="axe" d="M270.5 206v4"/>
          <text class="texte-doux" x="270.5" y="224" font-size="13" text-anchor="middle">S</text>
          <path class="axe" d="M300.7 206v4"/>
          <text class="texte-doux" x="300.7" y="224" font-size="13" text-anchor="middle">D</text>
          <path class="axe" d="M330.9 206v4"/>
          <text class="texte-doux" x="330.9" y="224" font-size="13" text-anchor="middle">L</text>
          <path class="axe" d="M44 206h-4"/>
          <text class="texte-doux" x="37" y="210.5" font-size="13" text-anchor="end">14</text>
          <path class="axe" d="M44 176.7h-4"/>
          <text class="texte-doux" x="37" y="181.2" font-size="13" text-anchor="end">15</text>
          <path class="axe" d="M44 147.3h-4"/>
          <text class="texte-doux" x="37" y="151.8" font-size="13" text-anchor="end">16</text>
          <path class="axe" d="M44 118h-4"/>
          <text class="texte-doux" x="37" y="122.5" font-size="13" text-anchor="end">17</text>
          <path class="axe" d="M44 88.7h-4"/>
          <text class="texte-doux" x="37" y="93.2" font-size="13" text-anchor="end">18</text>
          <path class="axe" d="M44 59.3h-4"/>
          <text class="texte-doux" x="37" y="63.8" font-size="13" text-anchor="end">19</text>
          <path class="axe" d="M44 30h-4"/>
          <text class="texte-doux" x="37" y="34.5" font-size="13" text-anchor="end">20</text>
          <text class="texte-doux" x="4" y="14" font-size="13">Température (°C)</text>
          <text class="texte-doux" x="350" y="243" font-size="13" text-anchor="end">Jour de la semaine (S : samedi, D : dimanche…)</text>
          <path class="axe" opacity="0.35" d="M44 176.7H346M44 147.3H346M44 118H346M44 88.7H346M44 59.3H346M44 30H346"/>
          <path class="axe" opacity="0.35" d="M74.2 30V206M104.4 30V206M134.6 30V206M164.8 30V206M195 30V206M225.2 30V206M255.4 30V206M285.6 30V206M315.8 30V206"/>
          <path class="trait" d="M44 176.7L84.3 176.7L99.4 118L114.5 118L114.5 118L115.7 59.3L127.1 59.3L132.1 112.1L137.1 118L144.7 118L145.9 59.3L157.3 59.3L162.3 112.1L167.3 118L174.9 118L176.1 59.3L187.5 59.3L192.5 112.1L197.5 118L205.1 118L206.3 59.3L217.7 59.3L222.7 112.1L227.7 118L235.3 118L236.5 59.3L247.9 59.3L252.9 112.1L257.9 118L283.1 129.7L313.3 144.4L320.8 118L325.9 118L327.1 59.3L338.5 59.3L343.5 112.1"/>
          <path class="pointille" d="M114.5 22V206"/>
          <text class="texte" x="118.5" y="28" font-size="13">Reprise lundi à 8 h</text>
        </svg><figcaption>Résultat simplifié de la simulation thermique dynamique. Les cours reprennent le lundi à 8 h.</figcaption></figure>`
    },
    {
      titre: 'Document 4. Effet de la vitesse de l\'air sur la température ressentie',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 270" role="img" aria-labelledby="gc17-bras-t gc17-bras-d">
          <title id="gc17-bras-t">Variation de température ressentie selon l'humidité et la vitesse de l'air</title>
          <desc id="gc17-bras-d">Trois droites donnent la variation de température ressentie en fonction de l'humidité relative, pour 0,1 mètre par seconde, 0,5 mètre par seconde et 1 mètre par seconde.</desc>
          <path class="axe" d="M44 20V226H352"/>
          <path class="axe" opacity="0.35" d="M87.1 30V226M130.3 30V226M173.4 30V226M216.6 30V226M259.7 30V226M302.9 30V226M44 193.3H346M44 160.7H346M44 128H346M44 95.3H346M44 62.7H346M44 30H346"/>
          <path class="axe" d="M87.1 226v4"/>
          <text class="texte-doux" x="87.1" y="244" font-size="13" text-anchor="middle">30</text>
          <path class="axe" d="M130.3 226v4"/>
          <text class="texte-doux" x="130.3" y="244" font-size="13" text-anchor="middle">40</text>
          <path class="axe" d="M173.4 226v4"/>
          <text class="texte-doux" x="173.4" y="244" font-size="13" text-anchor="middle">50</text>
          <path class="axe" d="M216.6 226v4"/>
          <text class="texte-doux" x="216.6" y="244" font-size="13" text-anchor="middle">60</text>
          <path class="axe" d="M259.7 226v4"/>
          <text class="texte-doux" x="259.7" y="244" font-size="13" text-anchor="middle">70</text>
          <path class="axe" d="M302.9 226v4"/>
          <text class="texte-doux" x="302.9" y="244" font-size="13" text-anchor="middle">80</text>
          <path class="axe" d="M44 226h-4"/>
          <text class="texte-doux" x="37" y="230.5" font-size="13" text-anchor="end">−6</text>
          <path class="axe" d="M44 193.3h-4"/>
          <text class="texte-doux" x="37" y="197.8" font-size="13" text-anchor="end">−5</text>
          <path class="axe" d="M44 160.7h-4"/>
          <text class="texte-doux" x="37" y="165.2" font-size="13" text-anchor="end">−4</text>
          <path class="axe" d="M44 128h-4"/>
          <text class="texte-doux" x="37" y="132.5" font-size="13" text-anchor="end">−3</text>
          <path class="axe" d="M44 95.3h-4"/>
          <text class="texte-doux" x="37" y="99.8" font-size="13" text-anchor="end">−2</text>
          <path class="axe" d="M44 62.7h-4"/>
          <text class="texte-doux" x="37" y="67.2" font-size="13" text-anchor="end">−1</text>
          <path class="axe" d="M44 30h-4"/>
          <text class="texte-doux" x="37" y="34.5" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="4" y="14" font-size="13">Variation ressentie (°C)</text>
          <text class="texte-doux" x="350" y="263" font-size="13" text-anchor="end">Humidité relative (%)</text>
          <path class="trait" d="M52.6 157.4L302.9 62.7"/>
          <path class="trait" d="M52.6 190.1L302.9 95.3"/>
          <path class="trait" d="M52.6 222.7L302.9 128"/>
          <text class="texte" x="294.9" y="55.7" font-size="13">0,1 m/s</text>
          <text class="texte" x="294.9" y="88.3" font-size="13">0,5 m/s</text>
          <text class="texte" x="294.9" y="121" font-size="13">1 m/s</text>
        </svg><figcaption>Exemple de lecture : à 60 % d'humidité relative et 0,5 m/s, la personne ressent 3 °C de moins.</figcaption></figure>`
    },
    {
      titre: 'Document 5. Températures d\'eau prévues autour de la pompe à chaleur',
      html: '<table><thead><tr><th>Saison</th><th>Côté bâtiment : départ / retour</th><th>Côté sol, circuit de la pompe à chaleur : entrée / sortie</th><th>Côté sol, circuit des sondes : arrivée / départ</th></tr></thead><tbody><tr><td>Hiver</td><td>40,7 °C / 35 °C</td><td>13 °C / 9 °C</td><td>13 °C / 10 °C</td></tr><tr><td>Été</td><td>10 °C / 15 °C</td><td>25 °C / 30,6 °C</td><td>22 °C / 25 °C</td></tr></tbody></table><p>Débits prévus : 30,8 m³/h côté bâtiment, 32,8 m³/h côté sol dans la pompe à chaleur, 60 m³/h dans les sondes.</p>'
    },
    {
      titre: 'Document 6. Schéma de principe de la pompe à chaleur géothermique',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 372" role="img" aria-labelledby="gc17-pac-t gc17-pac-d">
          <title id="gc17-pac-t">Pompe à chaleur entre le bâtiment et les sondes géothermiques</title>
          <desc id="gc17-pac-d">L'échangeur E1 est relié au bâtiment, l'échangeur E2 au collecteur côté sol. Les températures T1 à T6 sont repérées sur les circuits. Deux vannes fermées attendent un futur raccordement.</desc>
          <path class="trait" d="M130 90H50V34H330M230 90H330"/>
          <path class="trait" d="M130 150H50V250M230 150H290V250"/>
          <path class="trait" d="M40 250H320M40 256H320"/>
          <path class="trait" d="M100 256V318M240 256V318"/>
          <rect class="point" x="130" y="78" width="100" height="24"/><rect class="point" x="130" y="138" width="100" height="24"/>
          <path class="trait-doux" d="M150 102V138M210 102V138"/>
          <text class="texte" x="180" y="94.5" font-size="13" text-anchor="middle">E1</text><text class="texte" x="180" y="154.5" font-size="13" text-anchor="middle">E2</text>
          <text class="texte-doux" x="180" y="125" font-size="13" text-anchor="middle">Fluide</text>
          <path class="trait" d="M196 30L203 34L196 38"/><path class="trait" d="M294 94L287 90L294 86"/><path class="trait" d="M96 146L103 150L96 154"/><path class="trait" d="M256 146L263 150L256 154"/><path class="trait" d="M294 196L290 203L286 196"/>
          <circle class="point" cx="50" cy="205" r="11"/><path class="trait" d="M40.9 211.1L50 194L59.1 211.1"/><circle class="point" cx="240" cy="292" r="11"/><path class="trait" d="M249.1 286L240 303L230.9 286"/>
          <path class="trait" d="M96 294L100 287L104 294"/>
          <circle class="point" cx="105" cy="90" r="4"/><text class="texte" x="105" y="80" font-size="13" text-anchor="middle">T1</text>
          <circle class="point" cx="255" cy="90" r="4"/><text class="texte" x="255" y="80" font-size="13" text-anchor="middle">T2</text>
          <circle class="point" cx="75" cy="150" r="4"/><text class="texte" x="75" y="140" font-size="13" text-anchor="middle">T3</text>
          <circle class="point" cx="275" cy="150" r="4"/><text class="texte" x="275" y="140" font-size="13" text-anchor="middle">T4</text>
          <circle class="point" cx="100" cy="272" r="4"/><text class="texte" x="92" y="277" font-size="13" text-anchor="end">T5</text>
          <circle class="point" cx="240" cy="272" r="4"/><text class="texte" x="250" y="277" font-size="13">T6</text>
          <path class="trait" d="M100 318V360H112V318M228 318V360H240V318"/>
          <path class="trait" d="M112 318H228"/>
          <text class="texte-doux" x="170" y="346" font-size="13" text-anchor="middle">Sondes</text>
          <text class="texte-doux" x="330" y="24" font-size="13" text-anchor="end">Vers le bâtiment</text>
          <text class="texte-doux" x="330" y="110" font-size="13" text-anchor="end">Retour</text>
          <text class="texte-doux" x="165" y="243" font-size="13" text-anchor="middle">Collecteur</text>
          <path class="trait" d="M320 253H345"/><path class="point" d="M332 253L324 247L324 259Z"/><path class="point" d="M332 253L340 259L340 247Z"/>
          <text class="texte-doux" x="356" y="240" font-size="13" text-anchor="end">Attente</text>
        </svg><figcaption>E1 et E2 : échangeurs de la pompe à chaleur. « Attente » : vannes fermées, prévues pour raccorder plus tard un équipement de recharge du sol.</figcaption></figure>`
    },
    {
      titre: 'Document 7. Courbe de la pompe de charge de la pompe à chaleur',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 290" role="img" aria-labelledby="gc17-pmp-t gc17-pmp-d">
          <title id="gc17-pmp-t">Hauteur manométrique de la pompe en fonction du débit</title>
          <desc id="gc17-pmp-d">La hauteur vaut 7,1 mètres à débit nul, 6 mètres à 27,5 mètres cubes par heure, 5,1 mètres à 35 mètres cubes par heure et 2,5 mètres à 50 mètres cubes par heure.</desc>
          <path class="axe" d="M44 20V246H352"/>
          <path class="axe" opacity="0.35" d="M74.2 30V246M104.4 30V246M134.6 30V246M164.8 30V246M195 30V246M225.2 30V246M255.4 30V246M285.6 30V246M315.8 30V246M346 30V246M44 219H346M44 192H346M44 165H346M44 138H346M44 111H346M44 84H346M44 57H346M44 30H346"/>
          <path class="axe" d="M44 246v4"/>
          <text class="texte-doux" x="44" y="264" font-size="13" text-anchor="middle">0</text>
          <path class="axe" d="M74.2 246v4"/>
          <text class="texte-doux" x="74.2" y="264" font-size="13" text-anchor="middle">5</text>
          <path class="axe" d="M104.4 246v4"/>
          <text class="texte-doux" x="104.4" y="264" font-size="13" text-anchor="middle">10</text>
          <path class="axe" d="M134.6 246v4"/>
          <text class="texte-doux" x="134.6" y="264" font-size="13" text-anchor="middle">15</text>
          <path class="axe" d="M164.8 246v4"/>
          <text class="texte-doux" x="164.8" y="264" font-size="13" text-anchor="middle">20</text>
          <path class="axe" d="M195 246v4"/>
          <text class="texte-doux" x="195" y="264" font-size="13" text-anchor="middle">25</text>
          <path class="axe" d="M225.2 246v4"/>
          <text class="texte-doux" x="225.2" y="264" font-size="13" text-anchor="middle">30</text>
          <path class="axe" d="M255.4 246v4"/>
          <text class="texte-doux" x="255.4" y="264" font-size="13" text-anchor="middle">35</text>
          <path class="axe" d="M285.6 246v4"/>
          <text class="texte-doux" x="285.6" y="264" font-size="13" text-anchor="middle">40</text>
          <path class="axe" d="M315.8 246v4"/>
          <text class="texte-doux" x="315.8" y="264" font-size="13" text-anchor="middle">45</text>
          <path class="axe" d="M346 246v4"/>
          <text class="texte-doux" x="346" y="264" font-size="13" text-anchor="middle">50</text>
          <path class="axe" d="M44 246h-4"/>
          <text class="texte-doux" x="37" y="250.5" font-size="13" text-anchor="end">0</text>
          <path class="axe" d="M44 219h-4"/>
          <text class="texte-doux" x="37" y="223.5" font-size="13" text-anchor="end">1</text>
          <path class="axe" d="M44 192h-4"/>
          <text class="texte-doux" x="37" y="196.5" font-size="13" text-anchor="end">2</text>
          <path class="axe" d="M44 165h-4"/>
          <text class="texte-doux" x="37" y="169.5" font-size="13" text-anchor="end">3</text>
          <path class="axe" d="M44 138h-4"/>
          <text class="texte-doux" x="37" y="142.5" font-size="13" text-anchor="end">4</text>
          <path class="axe" d="M44 111h-4"/>
          <text class="texte-doux" x="37" y="115.5" font-size="13" text-anchor="end">5</text>
          <path class="axe" d="M44 84h-4"/>
          <text class="texte-doux" x="37" y="88.5" font-size="13" text-anchor="end">6</text>
          <path class="axe" d="M44 57h-4"/>
          <text class="texte-doux" x="37" y="61.5" font-size="13" text-anchor="end">7</text>
          <path class="axe" d="M44 30h-4"/>
          <text class="texte-doux" x="37" y="34.5" font-size="13" text-anchor="end">8</text>
          <text class="texte-doux" x="4" y="14" font-size="13">Hauteur manométrique (m)</text>
          <text class="texte-doux" x="350" y="283" font-size="13" text-anchor="end">Débit (m³/h)</text>
          <path class="trait" d="M44 54.3L74.2 55.7L104.4 58.4L134.6 62.4L164.8 69.2L195 78.6L210.1 84L230 93.4L255.4 108.3L285.6 128.6L315.8 152.9L346 179.9"/>
        </svg><figcaption>Pressions relevées sur site : 2 bar à l'aspiration et 2,6 bar au refoulement. On prendra 1 bar pour 10 m de hauteur d'eau.</figcaption></figure>`
    },
    {
      titre: 'Document 8. Fluide R410A : pression absolue et température de changement d\'état',
      html: '<table><thead><tr><th>Pression absolue (bar)</th><th>Température (°C)</th></tr></thead><tbody><tr><td>6,8</td><td>−5</td></tr><tr><td>8,0</td><td>0</td></tr><tr><td>8,5</td><td>2</td></tr><tr><td>9,4</td><td>5</td></tr><tr><td>10,9</td><td>10</td></tr><tr><td>24,3</td><td>40</td></tr><tr><td>27,3</td><td>45</td></tr><tr><td>28,0</td><td>46</td></tr><tr><td>30,7</td><td>50</td></tr></tbody></table><p>Le mélange se comporte presque comme un corps pur : on néglige son glissement de température.</p>'
    },
    {
      titre: 'Document 9. Départ du réseau de plancher chauffant et rafraîchissant',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 210" role="img" aria-labelledby="gc17-v3v-t gc17-v3v-d">
          <title id="gc17-v3v-t">Départ du plancher avec une vanne à trois voies</title>
          <desc id="gc17-v3v-d">L'eau du collecteur aller arrive dans une vanne à trois voies motorisée. La vanne reçoit aussi une partie de l'eau de retour. Une pompe placée après la vanne alimente le plancher.</desc>
          <path class="trait" d="M20 180H340M20 196H340"/>
          <path class="trait" d="M110 180V30M230 196V30M110 120H230"/>
          <path class="point" d="M110 120L116 111L104 111Z"/><path class="point" d="M110 120L104 129L116 129Z"/><path class="point" d="M110 120L119 126L119 114Z"/>
          <path class="pointille" d="M101 120H84"/><rect class="point" x="66" y="111" width="18" height="18"/><text class="texte" x="75" y="125" font-size="13" text-anchor="middle">M</text>
          <circle class="point" cx="110" cy="72" r="11"/><path class="trait" d="M100.9 78.1L110 61L119.1 78.1"/>
          <path class="trait" d="M106 42L110 35L114 42"/><path class="trait" d="M234 48L230 55L226 48"/><path class="trait" d="M184 124L177 120L184 116"/><path class="trait" d="M106 162L110 155L114 162"/>
          <text class="texte-doux" x="100" y="24" font-size="13" text-anchor="middle">Vers le plancher</text>
          <text class="texte-doux" x="240" y="24" font-size="13">Retour</text>
          <text class="texte" x="243" y="66" font-size="13">Hiver : 27 °C</text><text class="texte" x="243" y="83" font-size="13">Été : 21 °C</text>
          <text class="texte" x="128" y="60" font-size="13">32 °C</text><text class="texte" x="128" y="77" font-size="13">18 °C</text>
          <text class="texte" x="6" y="150" font-size="13">Hiver : 40 °C</text><text class="texte" x="6" y="167" font-size="13">Été : 10 °C</text>
          <text class="texte-doux" x="340" y="174" font-size="13" text-anchor="end">Collecteur aller</text>
        </svg><figcaption>Après la vanne : 32 °C en hiver, 18 °C en été. Les émetteurs de tous les réseaux ont des vannes 2 voies motorisées, et les pompes de distribution sont à vitesse variable.</figcaption></figure>`
    },
    {
      titre: 'Document 10. Schéma de commande des pompes A et B du circuit côté sol',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 300" role="img" aria-labelledby="gc17-cde-t gc17-cde-d">
          <title id="gc17-cde-t">Schéma de commande des deux pompes</title>
          <desc id="gc17-cde-d">Entre 24 V et 0 V, trois colonnes alimentent les relais KA2, KA5 et KA6. Un contact KA2 alimente deux branches. La première comprend KA5, un contact à ouverture KM11, la sortie R1 et la bobine KM10. La seconde comprend KA6, un contact à ouverture KM10, la sortie R2 et la bobine KM11.</desc>
          <path class="trait" d="M20 26H350M20 274H350"/>
          <text class="texte-doux" x="4" y="18" font-size="13">24 V</text><text class="texte-doux" x="4" y="292" font-size="13">0 V</text>
          <path class="trait" d="M40 26V60M40 86V214M40 228V274"/><path class="trait" d="M40 60v7M40 86v-7L32 66"/><text class="texte" x="45" y="78" font-size="13">CSP</text><rect class="point" x="26" y="214" width="28" height="14"/><text class="texte" x="58" y="245" font-size="13" text-anchor="middle">KA2</text><path class="trait" d="M104 26V60M104 86V214M104 228V274"/><path class="trait" d="M104 60v7M104 86v-7L96 66"/><text class="texte" x="109" y="78" font-size="13">Q10</text><rect class="point" x="90" y="214" width="28" height="14"/><text class="texte" x="122" y="245" font-size="13" text-anchor="middle">KA5</text><path class="trait" d="M166 26V60M166 86V214M166 228V274"/><path class="trait" d="M166 60v7M166 86v-7L158 66"/><text class="texte" x="171" y="78" font-size="13">Q11</text><rect class="point" x="152" y="214" width="28" height="14"/><text class="texte" x="184" y="245" font-size="13" text-anchor="middle">KA6</text>
          <path class="trait" d="M269 26V36M269 62V72M232 72H306"/><path class="trait" d="M269 36v7M269 62v-7L261 42"/><text class="texte" x="274" y="54" font-size="13">KA2</text>
          <path class="trait" d="M232 72V80M232 106V120M232 146V160M232 186V214M232 228V274"/><path class="trait" d="M232 80v7M232 106v-7L224 86"/><text class="texte" x="237" y="98" font-size="13">KA5</text><path class="trait" d="M232 120v7h8M232 146v-7L239 123"/><text class="texte" x="244" y="138" font-size="13">KM11</text><path class="trait" d="M232 160v7M232 186v-7L224 166"/><text class="texte" x="237" y="178" font-size="13">R1</text><rect class="point" x="218" y="214" width="28" height="14"/><text class="texte" x="238" y="245" font-size="13">KM10</text><path class="trait" d="M306 72V80M306 106V120M306 146V160M306 186V214M306 228V274"/><path class="trait" d="M306 80v7M306 106v-7L298 86"/><text class="texte" x="311" y="98" font-size="13">KA6</text><path class="trait" d="M306 120v7h8M306 146v-7L313 123"/><text class="texte" x="318" y="138" font-size="13">KM10</text><path class="trait" d="M306 160v7M306 186v-7L298 166"/><text class="texte" x="311" y="178" font-size="13">R2</text><rect class="point" x="292" y="214" width="28" height="14"/><text class="texte" x="312" y="245" font-size="13">KM11</text>
        </svg><figcaption>CSP : pressostat de manque d'eau, fermé quand la pression d'eau est correcte. Q10, Q11 : contacts auxiliaires des disjoncteurs des pompes A et B. R1, R2 : sorties tout ou rien de l'automate. KM10, KM11 : contacteurs des pompes A et B.</figcaption></figure><p>Information envoyée à l'automate :</p><table><thead><tr><th>Contact lu</th><th>Voie de l'automate</th><th>Fermé quand…</th></tr></thead><tbody><tr><td>KA2</td><td>DI2</td><td>l'eau est présente</td></tr><tr><td>KM10</td><td>DI6</td><td>la pompe A est en marche</td></tr><tr><td>KA5</td><td>DI7</td><td>la pompe A n'a pas de défaut</td></tr><tr><td>KM11</td><td>DI8</td><td>la pompe B est en marche</td></tr><tr><td>KA6</td><td>DI9</td><td>la pompe B n'a pas de défaut</td></tr></tbody></table>`
    },
    {
      titre: 'Document 11. Centrale de traitement d\'air de la salle polyvalente',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 210" role="img" aria-labelledby="gc17-cta-t gc17-cta-d">
          <title id="gc17-cta-t">Centrale double flux à roue de récupération</title>
          <desc id="gc17-cta-d">En bas, l'air neuf traverse un filtre 1, la roue 2, un caisson de mélange avec un registre 3, une batterie 4 et un ventilateur 5. En haut, l'air extrait traverse un filtre 6, la roue, puis un ventilateur de rejet.</desc>
          <path class="trait" d="M8 140H352M8 60H352"/>
          <path class="trait" d="M172 60V140"/>
          <path class="trait" d="M20 136L27 140L20 144"/><path class="trait" d="M334 136L341 140L334 144"/><path class="trait" d="M342 64L335 60L342 56"/><path class="trait" d="M24 64L17 60L24 56"/>
          <rect class="point" x="48" y="120" width="14" height="40"/><path class="trait-doux" d="M48 120L62 130L48 140L62 150L48 160"/><rect class="point" x="268" y="40" width="14" height="40"/><path class="trait-doux" d="M268 40L282 50L268 60L282 70L268 80"/>
          <rect class="point" x="104" y="34" width="24" height="132"/><path class="trait-doux" d="M104 100H128M116 34V166"/>
          <path class="trait" d="M162 108L182 92"/>
          <rect class="point" x="212" y="118" width="30" height="44"/><path class="trait" d="M212 162L242 118"/>
          <circle class="point" cx="284" cy="140" r="12"/><path class="trait" d="M277.4 130L296 140L277.4 150"/><circle class="point" cx="62" cy="60" r="12"/><path class="trait" d="M68.6 70L50 60L68.6 50"/>
          <path class="pointille" d="M314 60V34"/><circle class="point" cx="314" cy="22" r="13"/>
          <text class="texte" x="314" y="26.5" font-size="13" text-anchor="middle">CO₂</text>
          <circle class="point" cx="55" cy="184" r="10"/><text class="texte" x="55" y="188.5" font-size="13" text-anchor="middle">1</text><circle class="point" cx="116" cy="184" r="10"/><text class="texte" x="116" y="188.5" font-size="13" text-anchor="middle">2</text><circle class="point" cx="196" cy="100" r="10"/><text class="texte" x="196" y="104.5" font-size="13" text-anchor="middle">3</text><circle class="point" cx="227" cy="184" r="10"/><text class="texte" x="227" y="188.5" font-size="13" text-anchor="middle">4</text><circle class="point" cx="284" cy="184" r="10"/><text class="texte" x="284" y="188.5" font-size="13" text-anchor="middle">5</text><circle class="point" cx="275" cy="22" r="10"/><text class="texte" x="275" y="26.5" font-size="13" text-anchor="middle">6</text>
          <text class="texte-doux" x="0" y="112" font-size="13">Air neuf</text>
          <text class="texte-doux" x="356" y="118" font-size="13" text-anchor="end">Soufflage</text>
          <text class="texte-doux" x="356" y="86" font-size="13" text-anchor="end">Extrait</text>
          <text class="texte-doux" x="0" y="86" font-size="13">Rejet</text>
        </svg><figcaption>1 et 6 : filtres. 2 : roue de récupération. 3 : registre de recyclage. 4 : batterie à eau, chaude l'hiver et froide l'été. 5 : ventilateur de soufflage. CO₂ : capteur sur l'air extrait.</figcaption></figure><table><thead><tr><th>Hiver, tout air neuf</th><th>θ (°C)</th><th>HR (%)</th><th>r (g/kg)</th><th>h (kJ/kg)</th></tr></thead><tbody><tr><td>Air neuf extérieur</td><td>−5</td><td>90</td><td>2,2</td><td>0,5</td></tr><tr><td>Air neuf après la roue</td><td>15,4</td><td>53</td><td>5,7</td><td>30,0</td></tr><tr><td>Air extrait de la salle</td><td>19</td><td>50</td><td>6,8</td><td>36,4</td></tr><tr><td>Air rejeté après la roue</td><td>−1,4</td><td>99</td><td>3,3</td><td>6,9</td></tr></tbody></table><p>Débit d'air neuf et débit extrait : 8 500 m³/h chacun. Masse volumique de l'air : 1,2 kg/m³. Salle : 475 personnes, 18 m³/h d'air neuf par personne, 19 °C en hiver et 26 °C en été. L'humidité n'est pas réglée.</p>`
    },
    {
      titre: 'Document 12. Production d\'eau chaude solaire',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 312" role="img" aria-labelledby="gc17-ecs-t gc17-ecs-d">
          <title id="gc17-ecs-t">Schéma de la production d'eau chaude solaire</title>
          <desc id="gc17-ecs-d">Les capteurs chauffent un échangeur à plaques. Une seconde boucle chauffe les ballons. L'eau des ballons passe dans un mitigeur alimenté en eau froide, puis dans un préparateur à gaz avant la distribution. Le retour de boucle revient avant le préparateur.</desc>
          <path class="trait" d="M22 74L42 34H102L82 74Z"/><path class="trait-doux" d="M36 74L56 34M52 74L72 34M68 74L88 34"/>
          <path class="trait" d="M82 74V132H110M110 168H30V74"/>
          <path class="trait" d="M136 132H200M200 208H150V168H136"/>
          <path class="trait" d="M235 112V92H300M300 92V286M10 286H300M235 286V224"/>
          <path class="trait" d="M300 92V50M275 32H170M350 70H300"/>
          <rect class="point" x="110" y="122" width="26" height="56"/><path class="trait" d="M110 178L136 122"/>
          <rect class="point" x="200" y="112" width="70" height="112"/>
          <rect class="point" x="270" y="16" width="62" height="34"/><text class="texte" x="301" y="38" font-size="13" text-anchor="middle">Gaz</text>
          <path class="point" d="M300 92L291 86L291 98Z"/><path class="point" d="M300 92L306 83L294 83Z"/><path class="point" d="M300 92L294 101L306 101Z"/>
          <circle class="point" cx="30" cy="120" r="11"/><path class="trait" d="M20.9 126.1L30 109L39.1 126.1"/><circle class="point" cx="172" cy="208" r="11"/><path class="trait" d="M178.1 217.1L161 208L178.1 198.9"/><circle class="point" cx="326" cy="70" r="10"/><path class="trait" d="M331.5 78.3L316 70L331.5 61.7"/>
          <path class="trait" d="M86 108L82 115L78 108"/><path class="trait" d="M182 128L189 132L182 136"/><path class="trait" d="M231 258L235 251L239 258"/><path class="trait" d="M56 282L63 286L56 290"/><path class="trait" d="M184 36L177 32L184 28"/><path class="trait" d="M296 204L300 197L304 204"/>
          <circle class="point" cx="82" cy="96" r="4"/><text class="texte" x="90" y="101" font-size="13">TSC</text>
          <circle class="point" cx="212" cy="208" r="4"/><text class="texte" x="220" y="213" font-size="13">TBB</text>
          <text class="texte" x="235" y="160" font-size="13" text-anchor="middle">Ballons</text><text class="texte" x="235" y="177" font-size="13" text-anchor="middle">4 000 L</text>
          <text class="texte" x="294" y="82" font-size="13" text-anchor="end">Mitigeur</text>
          <text class="texte-doux" x="4" y="24" font-size="13">Capteurs</text>
          <circle class="point" cx="66" cy="168" r="10"/><text class="texte" x="66" y="172.5" font-size="13" text-anchor="middle">1</text><circle class="point" cx="160" cy="132" r="10"/><text class="texte" x="160" y="136.5" font-size="13" text-anchor="middle">2</text><circle class="point" cx="140" cy="286" r="10"/><text class="texte" x="140" y="290.5" font-size="13" text-anchor="middle">3</text><circle class="point" cx="222" cy="32" r="10"/><text class="texte" x="222" y="36.5" font-size="13" text-anchor="middle">4</text><circle class="point" cx="349" cy="70" r="10"/><text class="texte" x="349" y="74.5" font-size="13" text-anchor="middle">5</text>
          <text class="texte" x="123" y="196" font-size="13" text-anchor="middle">E</text>
          <text class="texte" x="46" y="148" font-size="13" text-anchor="middle">P1</text><text class="texte" x="172" y="236" font-size="13" text-anchor="middle">P2</text>
        </svg><figcaption>P1 : pompe du circuit des capteurs. P2 : pompe de charge des ballons. E : échangeur à plaques. TSC : température d'arrivée des capteurs. TBB : température en bas des ballons.</figcaption></figure>`
    }
  ],
  parties: [
    {
      titre: 'Performance du bâti et confort',
      intro: 'Le bureau d\'études vérifie que l\'enveloppe est assez performante et que les salles de classe restent confortables.',
      questions: [
        {
          enonce: 'Tu vérifies les murs extérieurs pour le dossier du maître d\'ouvrage. La valeur de référence retenue par l\'étude est $U_{\\text{réf}} = 0{,}40\\ \\text{W/(m²·K)}$.<br/><br/><strong>Calcule le coefficient $U$ des murs, conclus sur leur conformité, puis calcule le gain en pourcentage par rapport à la valeur de référence.</strong>',
          documents: [0],
          points: 1,
          correction: [
            'Résistance thermique totale du mur : $$\\begin{aligned} R_T &= R_{si} + R_{se} + \\sum \\dfrac{e}{\\lambda} + R_{\\text{air}} \\\\[8pt] R_T &= 0{,}17 + \\dfrac{0{,}18}{2} + \\dfrac{0{,}16}{0{,}032} \\\\[8pt] &\\quad + \\dfrac{0{,}0125}{0{,}32} + 0{,}25 \\\\[8pt] R_T &= 5{,}55\\ \\text{m²·K/W} \\end{aligned}$$',
            'Coefficient de transmission : $$\\begin{aligned} U &= \\dfrac{1}{R_T} = \\dfrac{1}{5{,}55} \\\\[8pt] U &= 0{,}18\\ \\text{W/(m²·K)} \\end{aligned}$$',
            '0,18 est inférieur à 0,40 : les murs sont conformes.',
            'Gain par rapport à la référence : $$\\begin{aligned} g &= \\dfrac{0{,}40 - 0{,}18}{0{,}40} \\\\[8pt] g &= 0{,}55 = 55\\ \\% \\end{aligned}$$Les murs laissent passer 55 % de chaleur en moins que la valeur de référence. La laine de verre apporte à elle seule 90 % de la résistance.'
          ]
        },
        {
          enonce: 'Le coefficient moyen de déperdition par les parois, noté $U_{\\text{bât}}$, a été calculé. Le maître d\'ouvrage veut une preuve que le lycée respecte la réglementation thermique en vigueur au dépôt du permis de construire.<br/><br/><strong>Quel document le bureau d\'études doit-il fournir, et que compare ce document ?</strong>',
          points: 0.5,
          correction: [
            'Il faut une <strong>étude thermique réglementaire</strong>, faite avec un logiciel conforme à la méthode de calcul officielle. Elle est complétée par une attestation de prise en compte de la réglementation.',
            'Cette étude compare les résultats du projet aux valeurs autorisées : les déperditions par les parois, la consommation d\'énergie primaire et la température intérieure atteinte en été. La seule valeur de $U_{\\text{bât}}$ ne suffit pas.'
          ]
        },
        {
          enonce: 'Observe la liaison entre le mur extérieur et le plancher intermédiaire.<br/><br/><strong>Explique ce qu\'est un pont thermique, puis explique la solution choisie par le concepteur en nommant l\'élément 4.</strong>',
          documents: [1],
          points: 0.75,
          correction: [
            'Un pont thermique est un point faible de l\'enveloppe : l\'isolation y est interrompue ou réduite, et la chaleur s\'y échappe plus vite que par les parois voisines. La surface intérieure y est plus froide, ce qui peut provoquer de la condensation et des moisissures.',
            'Avec une isolation par l\'intérieur, le plancher en béton couperait la couche d\'isolant et toucherait directement la façade froide.',
            'L\'élément 4 est un <strong>rupteur de pont thermique</strong>. C\'est un bloc isolant placé en bout de plancher, sur toute la périphérie. Il prolonge l\'isolant 2. Les aciers qui le traversent assurent la liaison mécanique entre le plancher et la façade.'
          ]
        },
        {
          enonce: 'Le gestionnaire du lycée veut comprendre le programme de chauffage simulé.<br/><br/><strong>Relève sur le graphique la température maintenue pendant les vacances, la température le jour et la nuit en période de cours, et la durée entre le début de la relance et la reprise des cours. Explique pourquoi la salle ne redescend pas à 15 °C pendant le week-end.</strong>',
          documents: [2],
          points: 0.75,
          correction: [
            'Vacances : 15 °C. Jours de cours : 19 °C le jour et 17 °C la nuit.',
            'La température commence à monter le dimanche vers 8 h et les cours reprennent le lundi à 8 h : la relance dure environ 24 h.',
            'Le week-end, le chauffage est réduit, mais la salle ne descend qu\'à 16 °C environ. Le bâtiment est très isolé et il a de l\'inertie : il se refroidit lentement et deux jours ne suffisent pas pour atteindre 15 °C.'
          ]
        },
        {
          enonce: 'En septembre, une salle de classe est à 29 °C avec 50 % d\'humidité relative. Le bureau d\'études propose des ventilateurs de plafond. La température ressentie ne doit pas dépasser 26 °C.<br/><br/><strong>Vérifie qu\'une vitesse d\'air de 0,5 m/s suffit, puis explique pourquoi une vitesse de 1 m/s ne serait pas adaptée.</strong>',
          documents: [3],
          points: 0.5,
          correction: [
            'Lecture à 50 % d\'humidité relative et 0,5 m/s : la variation ressentie est de −3,5 °C.',
            '$$\\begin{aligned} \\theta_{\\text{ressentie}} &= 29 - 3{,}5 \\\\[8pt] \\theta_{\\text{ressentie}} &= 25{,}5\\ \\text{°C} \\end{aligned}$$',
            '25,5 °C est inférieur à 26 °C : l\'objectif est atteint. L\'air en mouvement augmente la convection et l\'évaporation de la sueur sur la peau. La température de la salle, elle, ne change pas.',
            'À 1 m/s, la personne ressentirait 29 − 4,5 = 24,5 °C, ce qui n\'est pas nécessaire. Cette vitesse créerait une gêne : sensation de courant d\'air, feuilles qui s\'envolent, bruit et consommation plus élevés.'
          ]
        }
      ]
    },
    {
      titre: 'Pompe à chaleur géothermique',
      intro: 'La pompe à chaleur eau/eau au R410A a une puissance calorifique de 225 kW. Elle couvre 90 % des besoins de chaleur du lycée.',
      questions: [
        {
          enonce: 'Le maître d\'ouvrage hésitait avec une pompe à chaleur air/eau, moins chère à installer.<br/><br/><strong>Donne deux arguments en faveur d\'une pompe à chaleur eau/eau sur sondes géothermiques, pour ce lycée du sud de la France.</strong>',
          points: 0.5,
          correction: [
            'La température du sol varie très peu dans l\'année. L\'hiver, la source est à 10 ou 13 °C alors que l\'air extérieur peut être sous 0 °C. L\'écart de température entre la source et l\'eau de chauffage est plus faible, donc le COP est meilleur et reste stable. Il n\'y a pas non plus de dégivrage.',
            'Le système est réversible : il rafraîchit aussi le lycée, ce qui est utile en mai, juin et septembre dans cette région. Le sol, plus frais que l\'air en été, donne aussi un bon rendement en froid.',
            'On peut aussi citer l\'absence d\'unité extérieure bruyante.'
          ]
        },
        {
          enonce: 'Tu prépares la fiche de contrôle du technicien d\'exploitation.<br/><br/><strong>Pour l\'hiver et pour l\'été, indique le rôle de E1 et de E2 (évaporateur ou condenseur) et les valeurs des températures T1 à T6.</strong>',
          documents: [4, 5],
          points: 1,
          correction: [
            '<table><thead><tr><th>Repère</th><th>Hiver</th><th>Été</th></tr></thead><tbody><tr><td>E1</td><td>Condenseur</td><td>Évaporateur</td></tr><tr><td>E2</td><td>Évaporateur</td><td>Condenseur</td></tr><tr><td>T1</td><td>40,7 °C</td><td>10 °C</td></tr><tr><td>T2</td><td>35 °C</td><td>15 °C</td></tr><tr><td>T3</td><td>13 °C</td><td>25 °C</td></tr><tr><td>T4</td><td>9 °C</td><td>30,6 °C</td></tr><tr><td>T5</td><td>13 °C</td><td>22 °C</td></tr><tr><td>T6</td><td>10 °C</td><td>25 °C</td></tr></tbody></table>',
            'L\'hiver, E1 chauffe l\'eau du bâtiment : le fluide y cède de la chaleur, c\'est le condenseur. E2 refroidit l\'eau qui vient du sol : c\'est l\'évaporateur.',
            'L\'été, le cycle est inversé : E1 refroidit l\'eau du bâtiment et E2 rejette la chaleur dans le sol.'
          ]
        },
        {
          enonce: 'Un compteur d\'énergie thermique est installé sur chaque réseau de distribution et sur la pompe à chaleur.<br/><br/><strong>Explique ce qu\'il mesure, avec quels capteurs, et donne la relation qu\'il utilise.</strong>',
          points: 0.5,
          correction: [
            'Il mesure l\'énergie thermique transportée par l\'eau d\'un réseau.',
            'Il utilise un débitmètre et deux sondes de température, une sur l\'aller et une sur le retour.',
            'Le calculateur détermine la puissance, puis additionne l\'énergie au cours du temps :$$\\begin{aligned} P &= \\rho \\times q_v \\times c \\times (\\theta_{\\text{aller}} - \\theta_{\\text{retour}}) \\\\[8pt] E &= P \\times t \\end{aligned}$$Avec $\\rho$ en kg/m³, $q_v$ en m³/s, $c$ en kJ/(kg·K), $P$ en kW, $t$ en h et $E$ en kWh. Sur un réseau réversible, il doit compter séparément le chaud et le froid.'
          ]
        },
        {
          enonce: 'À la mise en service, tu contrôles la pompe de charge de la pompe à chaleur. Le débit attendu est de 30,8 m³/h.<br/><br/><strong>Calcule la hauteur manométrique mesurée, lis le débit sur la courbe et calcule l\'écart en pourcentage par rapport au débit attendu. Propose une cause et une action.</strong>',
          documents: [6],
          points: 0.75,
          correction: [
            '$$\\begin{aligned} \\Delta p &= 2{,}6 - 2 = 0{,}6\\ \\text{bar} \\\\[8pt] H_m &= 0{,}6 \\times 10 = 6\\ \\text{m} \\end{aligned}$$',
            'Sur la courbe, 6 m correspond à un débit d\'environ 27,5 m³/h.',
            '$$\\begin{aligned} e &= \\dfrac{30{,}8 - 27{,}5}{30{,}8} \\\\[8pt] e &= 0{,}107 \\approx 11\\ \\% \\end{aligned}$$',
            'Le débit est inférieur de 11 % au débit attendu.',
            'Cause possible : la perte de charge du circuit est trop grande, par exemple parce que la vanne de réglage est trop fermée ou qu\'un filtre est encrassé. Action : ouvrir la vanne de réglage ou nettoyer le filtre, puis refaire la mesure.',
            'Autre réponse valable : les manomètres manquent de précision. À 30,8 m³/h, la hauteur serait de 5,65 m, soit 0,565 bar. L\'écart avec 0,6 bar est difficile à lire sur un manomètre de chantier.'
          ]
        },
        {
          enonce: 'Les sondes géothermiques prélèvent 40 W par mètre de longueur. Chaque sonde a une longueur totale de 90 m, aller et retour compris. La puissance calorifique de la pompe à chaleur est de 225 kW et son COP moyen de 4,5.<br/><br/><strong>Calcule la puissance prélevée dans le sol, puis le nombre de sondes nécessaires.</strong>',
          points: 0.75,
          correction: [
            'Puissance électrique absorbée : $$\\begin{aligned} P_a &= \\dfrac{P_c}{COP} = \\dfrac{225}{4{,}5} \\\\[8pt] P_a &= 50\\ \\text{kW} \\end{aligned}$$',
            'Puissance prélevée dans le sol : $$\\begin{aligned} P_0 &= P_c - P_a \\\\[8pt] P_0 &= 225 - 50 = 175\\ \\text{kW} \\end{aligned}$$',
            'Puissance d\'une sonde : $$\\begin{aligned} P_s &= 40 \\times 90 \\\\[8pt] P_s &= 3\\,600\\ \\text{W} = 3{,}6\\ \\text{kW} \\end{aligned}$$',
            'Nombre de sondes : $$\\begin{aligned} N &= \\dfrac{175}{3{,}6} = 48{,}6 \\end{aligned}$$Il faut 49 sondes : on arrondit à l\'entier supérieur.'
          ]
        },
        {
          enonce: 'Le chauffage du lycée demande 180 MWh par an. La pompe à chaleur en fournit 90 % avec un COP moyen de 4,5. Le champ compte 49 sondes de 90 m. L\'été, le rafraîchissement rend au sol 11,5 kWh par mètre de sonde et par an.<br/><br/><strong>Calcule l\'énergie prélevée dans le sol par mètre de sonde et par an, puis explique l\'intérêt des vannes en attente du schéma.</strong>',
          documents: [5],
          points: 0.75,
          correction: [
            'Énergie fournie par la pompe à chaleur : $$\\begin{aligned} E_c &= 0{,}90 \\times 180 = 162\\ \\text{MWh} \\end{aligned}$$',
            'Énergie électrique consommée : $$\\begin{aligned} E_a &= \\dfrac{162}{4{,}5} = 36\\ \\text{MWh} \\end{aligned}$$',
            'Énergie prélevée dans le sol : $$\\begin{aligned} E_0 &= 162 - 36 = 126\\ \\text{MWh} \\\\[8pt] e_0 &= \\dfrac{126\\,000}{49 \\times 90} \\\\[8pt] e_0 &= 28{,}6\\ \\text{kWh/m par an} \\end{aligned}$$',
            'Bilan annuel du sol : $$\\begin{aligned} 28{,}6 - 11{,}5 &= 17{,}1\\ \\text{kWh/m par an} \\end{aligned}$$',
            'On prélève chaque année plus de chaleur qu\'on n\'en rend. Le sol risque de se refroidir année après année, et le COP de baisser. Les vannes en attente permettront de raccorder un équipement qui recharge le sol l\'été, par exemple des capteurs solaires.'
          ]
        },
        {
          enonce: 'Un jour d\'hiver, le technicien lit sur ses manomètres 7,5 bar à l\'aspiration et 27 bar au refoulement. Ce sont des pressions relatives. La pression atmosphérique est de 1 bar et on néglige les pertes de charge.<br/><br/><strong>Détermine les températures d\'évaporation et de condensation, puis dis si elles sont compatibles avec les températures d\'eau d\'hiver.</strong>',
          documents: [7, 4],
          points: 0.75,
          correction: [
            'Pressions absolues : $$\\begin{aligned} p_0 &= 7{,}5 + 1 = 8{,}5\\ \\text{bar} \\\\[8pt] p_k &= 27 + 1 = 28\\ \\text{bar} \\end{aligned}$$',
            'Lecture du tableau : évaporation à 2 °C et condensation à 46 °C.',
            'Évaporateur : l\'eau doit passer de 13 °C à 9 °C. Le fluide à 2 °C est plus froid que l\'eau, même à la sortie : la chaleur va bien de l\'eau vers le fluide. À 2 °C, l\'eau ne risque pas de geler.',
            'Condenseur : l\'eau doit passer de 35 °C à 40,7 °C. Le fluide condense à 46 °C, plus chaud que l\'eau à la sortie : la chaleur va bien du fluide vers l\'eau.',
            'Les pressions sont compatibles avec le fonctionnement prévu.'
          ]
        },
        {
          enonce: 'Pour la supervision, on veut raccorder à la gestion technique : la température extérieure, le compteur d\'énergie à impulsions, la mise en marche de la pompe de charge, son défaut, et la puissance du brûleur modulant de la chaudière.<br/><br/><strong>Pour chacun de ces points, donne le type de voie de l\'automate : entrée ou sortie, analogique ou tout ou rien.</strong>',
          points: 0.5,
          correction: [
            '<table><thead><tr><th>Point</th><th>Fonction</th><th>Voie</th></tr></thead><tbody><tr><td>Température extérieure</td><td>Mesure</td><td>Entrée analogique</td></tr><tr><td>Compteur à impulsions</td><td>Comptage</td><td>Entrée tout ou rien</td></tr><tr><td>Marche de la pompe</td><td>Commande</td><td>Sortie tout ou rien</td></tr><tr><td>Défaut de la pompe</td><td>Alarme</td><td>Entrée tout ou rien</td></tr><tr><td>Puissance du brûleur</td><td>Réglage</td><td>Sortie analogique</td></tr></tbody></table>',
            'Une grandeur qui varie de façon continue demande une voie analogique. Un état à deux valeurs demande une voie tout ou rien. L\'automate reçoit une information par une entrée et envoie un ordre par une sortie.'
          ]
        },
        {
          enonce: 'Le réseau du plancher a une vanne à trois voies, alors que le réseau des centrales d\'air n\'en a pas. Le cahier des charges limite la température de départ du plancher à 37 °C au plus en hiver et à 16 °C au moins en été.<br/><br/><strong>Explique comment la puissance est réglée sur les réseaux sans vanne à trois voies. Donne le montage et la fonction de la vanne du plancher. Indique la sécurité à prévoir sur ce départ.</strong>',
          documents: [8],
          points: 0.75,
          correction: [
            'Réseaux sans vanne à trois voies : la puissance est réglée en faisant varier le débit. Les vannes 2 voies des émetteurs s\'ouvrent ou se ferment, et la pompe à vitesse variable s\'adapte.',
            'Vanne du plancher : elle est montée en <strong>mélange</strong>. Elle règle la température de l\'eau envoyée au plancher, et non le débit. L\'hiver, elle mélange l\'eau à 40 °C avec le retour à 27 °C pour obtenir 32 °C. L\'été, elle mélange l\'eau à 10 °C avec le retour à 21 °C pour obtenir 18 °C.',
            'Sécurité : un thermostat de sécurité sur le départ, indépendant de la régulation. Il arrête la pompe du plancher si l\'eau dépasse 37 °C en hiver, pour éviter l\'inconfort et protéger le sol, ou descend sous 16 °C en été, pour éviter la condensation sur le sol.'
          ]
        }
      ]
    },
    {
      titre: 'Commande des pompes',
      intro: 'Le circuit côté sol a deux pompes, A et B. La pompe A fonctionne normalement, la pompe B la remplace en cas de défaut. Elles permutent aussi toutes les 720 h.',
      questions: [
        {
          enonce: 'Tu prépares la liste des voies de l\'automate utilisées par ces deux pompes.<br/><br/><strong>Indique combien il faut d\'entrées tout ou rien et de sorties tout ou rien, et précise le rôle de chacune.</strong>',
          documents: [9],
          points: 0.75,
          correction: [
            'Deux sorties tout ou rien : R1 commande la pompe A et R2 commande la pompe B.',
            'Cinq entrées tout ou rien : DI2 pour le manque d\'eau, DI6 pour la marche de A, DI7 pour le défaut de A, DI8 pour la marche de B, DI9 pour le défaut de B.'
          ]
        },
        {
          enonce: '<strong>Liste toutes les conditions nécessaires pour que la bobine KM10 soit alimentée, c\'est-à-dire pour que la pompe A tourne.</strong>',
          documents: [9],
          points: 1,
          correction: [
            'On suit la branche de KM10 de haut en bas : tous les contacts en série doivent être fermés.',
            'KA2 fermé : le pressostat CSP est fermé, donc il n\'y a pas de manque d\'eau.',
            'KA5 fermé : le disjoncteur Q10 est enclenché, donc il n\'y a ni surcharge ni court-circuit sur la pompe A.',
            'KM11 au repos : la pompe B est arrêtée. Son contact à ouverture empêche les deux pompes de tourner ensemble.',
            'R1 fermé : l\'automate donne l\'ordre de marche de la pompe A.'
          ]
        },
        {
          enonce: 'La pompe A tourne depuis 20 heures. Q10 et Q11 sont enclenchés. KA2, KA5, KA6 et KM10 sont alimentés, KM11 ne l\'est pas. Le pressostat CSP détecte alors un manque d\'eau.<br/><br/><strong>Décris, dans l\'ordre et composant par composant, la réaction du système. Précise si l\'automate est informé et si la pompe B peut démarrer.</strong>',
          documents: [9],
          points: 1,
          correction: [
            '<table><thead><tr><th>Ordre</th><th>Composant</th><th>Nouvel état</th><th>Conséquence</th></tr></thead><tbody><tr><td>1</td><td>CSP</td><td>Ouvert</td><td>La bobine KA2 n\'est plus alimentée</td></tr><tr><td>2</td><td>KA2</td><td>Au repos</td><td>Son contact s\'ouvre dans le circuit de KM10 et de KM11</td></tr><tr><td>3</td><td>DI2</td><td>0</td><td>L\'automate est informé du manque d\'eau</td></tr><tr><td>4</td><td>KM10</td><td>Au repos</td><td>Ses contacts de puissance s\'ouvrent : la pompe A s\'arrête</td></tr><tr><td>5</td><td>DI6</td><td>0</td><td>L\'automate est informé de l\'arrêt de la pompe A</td></tr><tr><td>6</td><td>R1 et R2</td><td>Ouvertes</td><td>L\'automate retire les ordres de marche</td></tr></tbody></table>',
            'L\'automate est donc informé, par DI2 puis par DI6.',
            'La pompe B ne peut pas démarrer : le contact KA2 est commun aux deux branches. C\'est voulu, car une pompe qui tourne sans eau se détériore. L\'arrêt est câblé : il a lieu même si l\'automate est en panne.'
          ]
        }
      ]
    },
    {
      titre: 'Traitement d\'air de la salle polyvalente',
      intro: 'La centrale peut fonctionner en tout air neuf, en tout air recyclé ou en mélange.',
      questions: [
        {
          enonce: '<strong>Calcule le débit d\'air neuf nécessaire quand la salle est pleine et compare-le au débit de la centrale.</strong>',
          documents: [10],
          points: 0.5,
          correction: [
            '$$\\begin{aligned} q_v &= 475 \\times 18 \\\\[8pt] q_v &= 8\\,550\\ \\text{m³/h} \\end{aligned}$$',
            'La centrale souffle 8 500 m³/h. L\'écart est de 50 m³/h, soit 0,6 % : il est négligeable. Quand la salle est pleine, la centrale doit fonctionner en tout air neuf.'
          ]
        },
        {
          enonce: '<strong>Explique le rôle du filtre 6, placé sur l\'air extrait. Explique ensuite comment la supervision apprend qu\'il est encrassé : capteur, grandeur mesurée et type de voie.</strong>',
          documents: [10],
          points: 0.5,
          correction: [
            'Le filtre 6 retient les poussières de l\'air de la salle avant la roue. Il évite l\'encrassement de la roue et de l\'air recyclé.',
            'Un pressostat différentiel compare la pression avant et après le filtre. Plus le filtre est encrassé, plus la perte de charge augmente. Quand elle dépasse le seuil réglé, le contact change d\'état et active une entrée tout ou rien de l\'automate : une alarme demande le remplacement du filtre.'
          ]
        },
        {
          enonce: 'En occupation, le capteur de CO₂ règle l\'ouverture du volet d\'air neuf : 20 % à 600 ppm, 100 % à 1 000 ppm, de façon proportionnelle entre les deux.<br/><br/><strong>Explique le rôle de cette régulation, trace le graphe de l\'ouverture en fonction du taux de CO₂, puis calcule l\'ouverture à 800 ppm.</strong>',
          documents: [10],
          points: 0.75,
          correction: [
            'Le taux de CO₂ augmente avec le nombre de personnes. Le capteur agit sur les moteurs des volets d\'air neuf et de recyclage : plus il y a de monde, plus on introduit d\'air neuf. Quand la salle est peu occupée, on évite de chauffer de l\'air neuf inutile.',
            `<figure class="al-figure"><svg viewBox="0 0 360 230" role="img" aria-labelledby="gc17-co2-t gc17-co2-d">
                <title id="gc17-co2-t">Ouverture du volet d'air neuf en fonction du taux de CO₂</title>
                <desc id="gc17-co2-d">Le volet reste à 20 % jusqu'à 600 ppm, s'ouvre en ligne droite jusqu'à 100 % à 1000 ppm, puis reste à 100 %.</desc>
                <path class="axe" d="M44 20V186H352"/>
                <path class="axe" d="M44 186v4"/>
                <text class="texte-doux" x="44" y="204" font-size="13" text-anchor="middle">400</text>
                <path class="axe" d="M119.5 186v4"/>
                <text class="texte-doux" x="119.5" y="204" font-size="13" text-anchor="middle">600</text>
                <path class="axe" d="M195 186v4"/>
                <text class="texte-doux" x="195" y="204" font-size="13" text-anchor="middle">800</text>
                <path class="axe" d="M270.5 186v4"/>
                <text class="texte-doux" x="270.5" y="204" font-size="13" text-anchor="middle">1000</text>
                <path class="axe" d="M346 186v4"/>
                <text class="texte-doux" x="346" y="204" font-size="13" text-anchor="middle">1200</text>
                <path class="axe" d="M44 186h-4"/>
                <text class="texte-doux" x="37" y="190.5" font-size="13" text-anchor="end">0</text>
                <path class="axe" d="M44 157.6h-4"/>
                <text class="texte-doux" x="37" y="162.1" font-size="13" text-anchor="end">20</text>
                <path class="axe" d="M44 100.9h-4"/>
                <text class="texte-doux" x="37" y="105.4" font-size="13" text-anchor="end">60</text>
                <path class="axe" d="M44 44.2h-4"/>
                <text class="texte-doux" x="37" y="48.7" font-size="13" text-anchor="end">100</text>
                <text class="texte-doux" x="4" y="14" font-size="13">Ouverture (%)</text>
                <text class="texte-doux" x="350" y="223" font-size="13" text-anchor="end">Taux de CO₂ (ppm)</text>
                <path class="pointille" d="M119.5 157.6V186M195 186V100.9H44M270.5 44.2V186M44 44.2H270.5"/>
                <path class="trait" d="M44 157.6L119.5 157.6L270.5 44.2L346 44.2"/>
                <circle class="point" cx="195" cy="100.9" r="4"/>
              </svg><figcaption>Action proportionnelle entre 600 et 1 000 ppm.</figcaption></figure>`,
            '$$\\begin{aligned} x &= 20 + \\dfrac{800 - 600}{1000 - 600} \\times (100 - 20) \\\\[8pt] x &= 20 + 40 = 60\\ \\% \\end{aligned}$$À 800 ppm, le volet d\'air neuf est ouvert à 60 %.'
          ]
        },
        {
          enonce: 'Le cahier des charges prévoit une fonction de rafraîchissement gratuit, appelée free-cooling.<br/><br/><strong>Explique son principe et son intérêt, puis donne trois conditions nécessaires pour la mettre en marche.</strong>',
          points: 0.5,
          correction: [
            'On souffle de l\'air extérieur frais, en tout air neuf, sans alimenter la batterie froide et sans récupération sur la roue. Cet air évacue la chaleur stockée dans le bâtiment. Seuls les ventilateurs consomment de l\'énergie.',
            'Conditions possibles : une température intérieure trop élevée, par exemple plus de 24 °C ; une température extérieure nettement plus basse que la température intérieure ; un air extérieur pas trop froid, pour éviter l\'inconfort ; une période sans demande de chauffage, surtout la nuit au printemps, en été et en automne.'
          ]
        },
        {
          enonce: 'Les caractéristiques de la centrale viennent de deux dossiers : le DCE et le DOE.<br/><br/><strong>Donne la signification de ces sigles, le rôle de chaque dossier et le moment du projet où il est produit.</strong>',
          points: 0.5,
          correction: [
            '<strong>DCE</strong> : dossier de consultation des entreprises. Il est produit avant les travaux, pour l\'appel d\'offres. Il contient les plans et les cahiers des clauses. Les entreprises l\'utilisent pour établir leur prix.',
            '<strong>DOE</strong> : dossier des ouvrages exécutés. Il est remis par les entreprises à la fin des travaux. Il décrit ce qui a réellement été installé : plans, schémas, notices, réglages. Il sert à l\'exploitation, à l\'entretien et aux futurs travaux.'
          ]
        },
        {
          enonce: 'On étudie l\'hiver, en tout air neuf.<br/><br/><strong>Calcule l\'efficacité de la roue sur la température de l\'air neuf. Calcule ensuite la puissance récupérée. Explique enfin pourquoi l\'humidité absolue de l\'air neuf augmente dans la roue.</strong>',
          documents: [10],
          points: 1,
          correction: [
            'Efficacité sur la température : $$\\begin{aligned} \\varepsilon &= \\dfrac{15{,}4 - (-5)}{19 - (-5)} \\\\[8pt] \\varepsilon &= \\dfrac{20{,}4}{24} = 0{,}85 = 85\\ \\% \\end{aligned}$$',
            'Débit massique d\'air : $$\\begin{aligned} q_m &= \\dfrac{1{,}2 \\times 8\\,500}{3\\,600} \\\\[8pt] q_m &= 2{,}83\\ \\text{kg/s} \\end{aligned}$$',
            'Puissance récupérée : $$\\begin{aligned} P &= q_m \\times \\Delta h \\\\[8pt] P &= 2{,}83 \\times (30{,}0 - 0{,}5) \\\\[8pt] P &\\approx 83{,}5\\ \\text{kW} \\end{aligned}$$',
            'L\'humidité absolue passe de 2,2 à 5,7 g/kg. L\'air extrait se refroidit au contact de la roue et une partie de sa vapeur se condense sur elle. En tournant, la roue rend cette eau à l\'air neuf, qui est sec. La roue récupère donc de la chaleur sensible et de la chaleur latente.'
          ]
        },
        {
          enonce: 'Après la roue, la batterie chaude fournit 20 kW à l\'air neuf.<br/><br/><strong>Calcule l\'enthalpie puis la température de l\'air soufflé. Place les cinq états de l\'air sur un diagramme (température, humidité absolue) et trace les évolutions.</strong><br/><br/>Aide : pour un chauffage sans apport d\'eau, $\\Delta h \\approx 1{,}01 \\times \\Delta\\theta$.',
          documents: [10],
          points: 1,
          correction: [
            'Enthalpie de l\'air soufflé : $$\\begin{aligned} h_s &= h_e + \\dfrac{P}{q_m} \\\\[8pt] h_s &= 30{,}0 + \\dfrac{20}{2{,}83} \\\\[8pt] h_s &= 37{,}1\\ \\text{kJ/kg} \\end{aligned}$$',
            'Température de l\'air soufflé : $$\\begin{aligned} \\Delta\\theta &= \\dfrac{37{,}1 - 30{,}0}{1{,}01} = 7{,}0\\ \\text{°C} \\\\[8pt] \\theta_s &= 15{,}4 + 7{,}0 = 22{,}4\\ \\text{°C} \\end{aligned}$$',
            `<figure class="al-figure"><svg viewBox="0 0 360 290" role="img" aria-labelledby="gc17-air-t gc17-air-d">
                <title id="gc17-air-t">Évolutions de l'air dans la centrale en hiver</title>
                <desc id="gc17-air-d">L'air neuf passe de −5 °C et 2,2 g/kg à 15,4 °C et 5,7 g/kg dans la roue, puis à 22,4 °C à humidité constante dans la batterie. L'air extrait passe de 19 °C et 6,8 g/kg à −1,4 °C et 3,3 g/kg.</desc>
                <path class="axe" d="M44 20V246H352"/>
                <path class="axe" d="M70.6 246v4"/>
                <text class="texte-doux" x="70.6" y="264" font-size="13" text-anchor="middle">−5</text>
                <path class="axe" d="M115.1 246v4"/>
                <text class="texte-doux" x="115.1" y="264" font-size="13" text-anchor="middle">0</text>
                <path class="axe" d="M159.5 246v4"/>
                <text class="texte-doux" x="159.5" y="264" font-size="13" text-anchor="middle">5</text>
                <path class="axe" d="M203.9 246v4"/>
                <text class="texte-doux" x="203.9" y="264" font-size="13" text-anchor="middle">10</text>
                <path class="axe" d="M248.3 246v4"/>
                <text class="texte-doux" x="248.3" y="264" font-size="13" text-anchor="middle">15</text>
                <path class="axe" d="M292.7 246v4"/>
                <text class="texte-doux" x="292.7" y="264" font-size="13" text-anchor="middle">20</text>
                <path class="axe" d="M337.1 246v4"/>
                <text class="texte-doux" x="337.1" y="264" font-size="13" text-anchor="middle">25</text>
                <path class="axe" d="M44 246h-4"/>
                <text class="texte-doux" x="37" y="250.5" font-size="13" text-anchor="end">0</text>
                <path class="axe" d="M44 202.8h-4"/>
                <text class="texte-doux" x="37" y="207.3" font-size="13" text-anchor="end">2</text>
                <path class="axe" d="M44 159.6h-4"/>
                <text class="texte-doux" x="37" y="164.1" font-size="13" text-anchor="end">4</text>
                <path class="axe" d="M44 116.4h-4"/>
                <text class="texte-doux" x="37" y="120.9" font-size="13" text-anchor="end">6</text>
                <path class="axe" d="M44 73.2h-4"/>
                <text class="texte-doux" x="37" y="77.7" font-size="13" text-anchor="end">8</text>
                <path class="axe" d="M44 30h-4"/>
                <text class="texte-doux" x="37" y="34.5" font-size="13" text-anchor="end">10</text>
                <text class="texte-doux" x="4" y="14" font-size="13">r (g/kg air sec)</text>
                <text class="texte-doux" x="350" y="283" font-size="13" text-anchor="end">Température (°C)</text>
                <path class="pointille" d="M44 204.7L61.8 197L79.5 187.7L97.3 177.1L115.1 164.6L132.8 151.8L150.6 137.4L168.4 120.9L186.1 102.1L203.9 81.2L221.6 57.4L230.5 44.5L239.4 30.6"/>
                <path class="froid" d="M70.6 198.5L251.8 122.9"/>
                <path class="trait-doux" d="M283.8 99.1L102.6 174.7"/>
                <path class="chaud" d="M251.8 122.9L314 122.9"/>
                <circle class="point" cx="70.6" cy="198.5" r="4"/>
                <circle class="point" cx="251.8" cy="122.9" r="4"/>
                <circle class="point" cx="314" cy="122.9" r="4"/>
                <circle class="point" cx="283.8" cy="99.1" r="4"/>
                <circle class="point" cx="102.6" cy="174.7" r="4"/>
                <text class="texte" x="76.6" y="215.5" font-size="13">Air neuf</text>
                <text class="texte" x="186.1" y="176.6" font-size="13">Roue</text>
                <text class="texte" x="247.8" y="141.9" font-size="13">Après la roue</text>
                <text class="texte" x="346" y="158.9" font-size="13" text-anchor="end">Soufflage</text>
                <text class="texte" x="289.8" y="93.1" font-size="13">Extrait</text>
                <text class="texte" x="98.6" y="166.7" font-size="13" text-anchor="end">Rejet</text>
                <text class="texte-doux" x="215.6" y="49.6" font-size="13" text-anchor="end">Saturation</text>
              </svg><figcaption>La batterie chaude donne une évolution horizontale : l'humidité absolue reste à 5,7 g/kg.</figcaption></figure>`,
            'L\'air est soufflé à 22,4 °C environ. Il est plus chaud que la salle à 19 °C : il couvre donc une partie des déperditions.'
          ]
        }
      ]
    },
    {
      titre: 'Eau chaude sanitaire solaire',
      intro: 'L\'eau préchauffée dans les ballons peut dépasser 60 °C quand il y a beaucoup de soleil. Le préparateur à gaz complète pour distribuer l\'eau à 60 °C.',
      questions: [
        {
          enonce: '<strong>Donne le nom des circuits repérés 1 à 5 sur le schéma.</strong>',
          documents: [11],
          points: 0.5,
          correction: [
            '1 : circuit solaire primaire, entre les capteurs et l\'échangeur.',
            '2 : circuit de charge des ballons, entre l\'échangeur et les ballons.',
            '3 : arrivée d\'eau froide adoucie.',
            '4 : départ de l\'eau chaude sanitaire vers les points de puisage.',
            '5 : retour de la boucle d\'eau chaude sanitaire. L\'eau y circule en permanence pour rester chaude jusqu\'aux robinets.'
          ]
        },
        {
          enonce: '<strong>Indique quel fluide circule dans les capteurs et pourquoi on n\'utilise pas d\'eau pure.</strong>',
          documents: [11],
          points: 0.5,
          correction: [
            'C\'est un mélange d\'eau et de glycol, un antigel.',
            'Les capteurs et une partie des tuyaux sont dehors. L\'eau pure pourrait geler l\'hiver, augmenter de volume et les faire éclater.'
          ]
        },
        {
          enonce: '<strong>Donne les deux fonctions de l\'échangeur E.</strong>',
          documents: [11],
          points: 0.5,
          correction: [
            'Il transmet la chaleur des capteurs à l\'eau sanitaire.',
            'Il sépare les deux fluides : l\'eau glycolée ne doit jamais être en contact avec l\'eau que l\'on consomme. Il permet aussi d\'avoir des pressions différentes dans les deux circuits.'
          ]
        },
        {
          enonce: 'La pompe P2 démarre quand TSC dépasse TBB de 6 °C. Elle s\'arrête quand cet écart descend à 2 °C.<br/><br/><strong>Trace le graphe de fonctionnement de P2 en fonction de l\'écart TSC − TBB, nomme ce type de régulation et explique l\'intérêt des deux seuils.</strong>',
          documents: [11],
          points: 0.75,
          correction: [
            `<figure class="al-figure"><svg viewBox="0 0 360 220" role="img" aria-labelledby="gc17-hyst-t gc17-hyst-d">
                <title id="gc17-hyst-t">Marche de la pompe en fonction de l'écart de température</title>
                <desc id="gc17-hyst-d">La pompe démarre quand l'écart atteint 6 °C en montant, et s'arrête quand il descend à 2 °C.</desc>
                <path class="axe" d="M58 20V176H352"/>
                <path class="axe" d="M58 176v4"/>
                <text class="texte-doux" x="58" y="194" font-size="13" text-anchor="middle">0</text>
                <path class="axe" d="M122 176v4"/>
                <text class="texte-doux" x="122" y="194" font-size="13" text-anchor="middle">2</text>
                <path class="axe" d="M186 176v4"/>
                <text class="texte-doux" x="186" y="194" font-size="13" text-anchor="middle">4</text>
                <path class="axe" d="M250 176v4"/>
                <text class="texte-doux" x="250" y="194" font-size="13" text-anchor="middle">6</text>
                <path class="axe" d="M314 176v4"/>
                <text class="texte-doux" x="314" y="194" font-size="13" text-anchor="middle">8</text>
                <path class="axe" d="M58 176h-4"/>
                <text class="texte-doux" x="51" y="180.5" font-size="13" text-anchor="end">Arrêt</text>
                <path class="axe" d="M58 59.2h-4"/>
                <text class="texte-doux" x="51" y="63.7" font-size="13" text-anchor="end">Marche</text>
                <text class="texte-doux" x="0" y="14" font-size="13">État de P2</text>
                <text class="texte-doux" x="350" y="213" font-size="13" text-anchor="end">TSC − TBB (°C)</text>
                <path class="trait" d="M58 173.7L250 173.7L250 59.2"/>
                <path class="trait" d="M346 59.2L122 59.2L122 173.7"/>
                <path class="trait" d="M246 121.6L250 114.6L254 121.6"/>
                <path class="trait" d="M126 113.6L122 120.6L118 113.6"/>
                <path class="trait" d="M190 63.2L183 59.2L190 55.2"/>
                <path class="trait" d="M182 169.7L189 173.7L182 177.7"/>
              </svg><figcaption>La montée se lit à 6 °C et la descente à 2 °C.</figcaption></figure>`,
            'C\'est une régulation tout ou rien avec un différentiel de 4 °C.',
            'Avec un seul seuil, la pompe démarrerait et s\'arrêterait sans cesse dès que l\'écart passe autour de cette valeur. Le premier seuil garantit aussi un apport de chaleur utile. Le second évite de refroidir les ballons.'
          ]
        },
        {
          enonce: '<strong>Justifie la présence du mitigeur entre les ballons et le préparateur à gaz.</strong>',
          documents: [11],
          points: 0.5,
          correction: [
            'L\'été, l\'eau des ballons peut dépasser 60 °C. Le mitigeur ajoute de l\'eau froide pour limiter la température envoyée au préparateur et aux usagers. Il évite les brûlures et la mise en sécurité du préparateur par surchauffe.',
            'On peut ainsi stocker de l\'eau plus chaude, donc plus d\'énergie solaire, et consommer moins de gaz.'
          ]
        }
      ]
    }
  ]
});
