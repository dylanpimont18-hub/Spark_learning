/* =========================================================
   Spark Learning – data/sujets/gc-sujet-2019.js
   Sujet d'entraînement de génie climatique : Hôtel de ville en bord de mer
   Règles de contenu : docs/guide-contenu-al.md
   ========================================================= */

window.SUJETS.push({
  id: 'gc-sujet-2019',
  subject: 'fed',
  title: 'Hôtel de ville en bord de mer',
  resume: 'Pompe à chaleur réversible, chauffe-eau solaire, centrale d\'air de la salle du conseil et ventilo-convecteurs d\'un hôtel de ville.',
  source: 'D\'après le sujet de BTS FED, session 2019',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées.',
  presentation: 'Une commune du sud de la France équipe son hôtel de ville, situé en front de mer. Le bâtiment a quatre étages et 2 812 m² : bureaux, accueil, salles de réunion et salle du conseil municipal.<br/><br/>Une pompe à chaleur air/eau réversible, posée en toiture, produit la chaleur ou le froid. Elle alimente des radiateurs, des ventilo-convecteurs et la centrale d\'air de la salle du conseil. Un chauffe-eau solaire produit l\'eau chaude sanitaire.<br/><br/>Tu analyses les solutions du bureau d\'études pendant la consultation des entreprises.',
  documents: [
    {
      titre: 'Document 1. Production de chaleur et de froid',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 232" role="img" aria-labelledby="gc19-prod-t gc19-prod-d">
          <title id="gc19-prod-t">Production par une pompe à chaleur réversible</title>
          <desc id="gc19-prod-d">La pompe à chaleur alimente un échangeur 1 par un circuit d'eau glycolée. L'échangeur alimente un ballon 3, avec un appareil de mesure 2 sur l'aller. La pompe 37 prend l'eau en haut du ballon pour les batteries chaudes, la pompe 38 prend l'eau en bas pour les batteries froides.</desc>
          <rect class="point" x="8" y="66" width="62" height="84"/><text class="texte" x="39" y="113" font-size="13" text-anchor="middle">PAC</text>
          <path class="trait" d="M70 84H124M124 132H70M148 84H214M214 132H148"/>
          <rect class="point" x="124" y="70" width="24" height="76"/><path class="trait" d="M124 146L148 70"/>
          <circle class="point" cx="96" cy="132" r="11"/><path class="trait" d="M102.1 141.1L85 132L102.1 122.9"/><circle class="point" cx="180" cy="132" r="11"/><path class="trait" d="M186.1 141.1L169 132L186.1 122.9"/>
          <path class="trait" d="M92 80L99 84L92 88"/><path class="trait" d="M156 80L163 84L156 88"/>
          <rect class="point" x="174" y="75" width="18" height="18"/><path class="trait" d="M178 89L188 79"/>
          <rect class="point" x="214" y="56" width="44" height="132"/>
          <circle class="point" cx="136" cy="166" r="10"/><text class="texte" x="136" y="170.5" font-size="13" text-anchor="middle">1</text><circle class="point" cx="183" cy="58" r="10"/><text class="texte" x="183" y="62.5" font-size="13" text-anchor="middle">2</text><circle class="point" cx="236" cy="120" r="10"/><text class="texte" x="236" y="124.5" font-size="13" text-anchor="middle">3</text>
          <path class="trait" d="M258 70H350M258 174H350"/>
          <circle class="point" cx="292" cy="70" r="11"/><path class="trait" d="M286 60.9L303 70L286 79.1"/><circle class="point" cx="292" cy="174" r="11"/><path class="trait" d="M286 164.9L303 174L286 183.1"/><path class="trait" d="M332 66L339 70L332 74"/><path class="trait" d="M332 170L339 174L332 178"/>
          <text class="texte" x="292" y="48" font-size="13" text-anchor="middle">37</text><text class="texte" x="292" y="204" font-size="13" text-anchor="middle">38</text>
          <text class="texte" x="354" y="98" font-size="13" text-anchor="end">Batteries</text><text class="texte" x="354" y="115" font-size="13" text-anchor="end">chaudes</text>
          <text class="texte" x="354" y="140" font-size="13" text-anchor="end">Batteries</text><text class="texte" x="354" y="157" font-size="13" text-anchor="end">froides</text>
          <text class="texte-doux" x="97" y="40" font-size="13" text-anchor="middle">Eau glycolée</text>
        </svg><figcaption>PAC : pompe à chaleur air/eau réversible, en toiture. 37 et 38 : pompes de distribution. Les retours vers le ballon ne sont pas représentés. La pompe à chaleur fonctionne en chaud l'hiver et en froid l'été.</figcaption></figure><table><thead><tr><th>Pompe à chaleur</th><th>Froid</th><th>Chaud</th></tr></thead><tbody><tr><td>Puissance nominale</td><td>154,7 kW (eau 7 °C / 12 °C, air 35 °C)</td><td>164,7 kW (eau à 45 °C, air 7 °C)</td></tr><tr><td>Besoins du bâtiment</td><td>55 kW</td><td>115,4 kW à −4 °C</td></tr><tr><td>Étages de puissance</td><td>100, 75, 50, 25 et 0 %</td><td>100, 75, 50, 25 et 0 %</td></tr></tbody></table><p>Quatre compresseurs identiques. Chaque compresseur démarre avec une temporisation.</p>`
    },
    {
      titre: 'Document 2. Simulation annuelle du chauffe-eau solaire',
      html: '<table><thead><tr><th>Mois</th><th>Besoins (kWh)</th><th>Apports solaires utiles (kWh)</th></tr></thead><tbody><tr><td>Janvier</td><td>551</td><td>193</td></tr><tr><td>Février</td><td>497</td><td>239</td></tr><tr><td>Mars</td><td>540</td><td>334</td></tr><tr><td>Avril</td><td>491</td><td>383</td></tr><tr><td>Mai</td><td>486</td><td>408</td></tr><tr><td>Juin</td><td>449</td><td>449</td></tr><tr><td>Juillet</td><td>454</td><td>454</td></tr><tr><td>Août</td><td>454</td><td>454</td></tr><tr><td>Septembre</td><td>449</td><td>387</td></tr><tr><td>Octobre</td><td>486</td><td>278</td></tr><tr><td>Novembre</td><td>491</td><td>201</td></tr><tr><td>Décembre</td><td>540</td><td>150</td></tr><tr><td><strong>Année</strong></td><td><strong>5 888</strong></td><td><strong>3 931</strong></td></tr></tbody></table><p>Solution solaire : 6 120 € HT, dont 4 900 € HT de matériel. TVA : 20 %. Subvention : 30 % du coût HT du matériel solaire. Solution tout électrique : 3 200 € TTC. Prix de l\'électricité : 0,14 € TTC par kWh. L\'abonnement est le même dans les deux cas.</p>'
    },
    {
      titre: 'Document 3. Chauffe-eau solaire',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 236" role="img" aria-labelledby="gc19-ecs-t gc19-ecs-d">
          <title id="gc19-ecs-t">Chauffe-eau solaire avec appoint électrique</title>
          <desc id="gc19-ecs-d">Les capteurs chauffent l'eau d'un ballon par un serpentin placé en bas. Une pompe fait circuler le fluide. Une résistance électrique est placée en haut du ballon. L'eau chaude sort en haut et passe dans l'élément 4, qui reçoit aussi de l'eau froide.</desc>
          <path class="trait" d="M24 76L44 36H104L84 76Z"/><path class="trait-doux" d="M38 76L58 36M54 76L74 36M70 76L90 36"/>
          <path class="trait" d="M84 76V150H190L180 158L190 166L180 174L190 182H32V76"/>
          <circle class="point" cx="32" cy="130" r="11"/><path class="trait" d="M22.9 136.1L32 119L41.1 136.1"/><path class="trait" d="M116 146L123 150L116 154"/><path class="trait" d="M124 186L117 182L124 178"/>
          <circle class="point" cx="84" cy="104" r="4"/><text class="texte" x="94" y="109" font-size="13">TC</text>
          <rect class="trait" x="164" y="50" width="72" height="158"/>
          <path class="trait" d="M236 92H212L206 98L200 86L194 98L188 86L182 92H176"/>
          <text class="texte" x="244" y="97" font-size="13">Appoint</text>
          <circle class="point" cx="218" cy="168" r="4"/><text class="texte" x="244" y="172" font-size="13">TB</text><path class="trait-doux" d="M222 168H240"/>
          <path class="trait" d="M200 50V28H292M308 28H352M300 36V216H200V208M352 216H300"/>
          <path class="point" d="M300 28L291 22L291 34Z"/><path class="point" d="M300 28L309 34L309 22Z"/><path class="point" d="M300 28L294 37L306 37Z"/><circle class="point" cx="326" cy="52" r="10"/><text class="texte" x="326" y="56.5" font-size="13" text-anchor="middle">4</text>
          <path class="trait" d="M246 24L253 28L246 32"/><path class="trait" d="M340 24L347 28L340 32"/><path class="trait" d="M334 220L327 216L334 212"/><path class="trait" d="M296 144L300 137L304 144"/><path class="trait" d="M254 220L247 216L254 212"/>
          <text class="texte" x="356" y="196" font-size="13" text-anchor="end">Froid</text>
          <text class="texte-doux" x="4" y="24" font-size="13">Capteurs</text>
        </svg><figcaption>Ballon de 300 L avec appoint électrique, 3 capteurs de 2 m². TC : température des capteurs. TB : température en bas du ballon. L'eau est stockée entre 60 °C et 90 °C.</figcaption></figure>`
    },
    {
      titre: 'Document 4. Centrale d\'air de la salle du conseil',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 222" role="img" aria-labelledby="gc19-cta-t gc19-cta-d">
          <title id="gc19-cta-t">Centrale double flux avec roue de récupération</title>
          <desc id="gc19-cta-d">En bas, l'air neuf traverse un registre, un filtre surveillé par l'élément 1, une batterie 2, une roue 3, une batterie 4 surveillée par l'élément 5, une batterie 6 et un ventilateur. En haut, l'air repris traverse un filtre, la roue et un ventilateur.</desc>
          <path class="trait" d="M4 150H356M4 70H356"/>
          <path class="trait" d="M8 146L15 150L8 154"/><path class="trait" d="M346 146L353 150L346 154"/><path class="trait" d="M354 74L347 70L354 66"/><path class="trait" d="M12 74L5 70L12 66"/>
          <path class="trait" d="M24 164L36 136M24 84L36 56"/>
          <rect class="point" x="48" y="130" width="14" height="40"/><path class="trait-doux" d="M48 130L62 140L48 150L62 160L48 170"/><rect class="point" x="290" y="50" width="14" height="40"/><path class="trait-doux" d="M290 50L304 60L290 70L304 80L290 90"/>
          <path class="pointille" d="M42 150V188H46M66 188H70V150"/><circle class="point" cx="56" cy="188" r="10"/><text class="texte" x="56" y="192.5" font-size="13" text-anchor="middle">1</text>
          <rect class="point" x="80" y="130" width="20" height="40"/><path class="trait" d="M80 170L100 130"/><circle class="point" cx="90" cy="190" r="10"/><text class="texte" x="90" y="194.5" font-size="13" text-anchor="middle">2</text>
          <rect class="point" x="124" y="44" width="22" height="132"/><path class="trait-doux" d="M124 110H146"/><circle class="point" cx="135" cy="196" r="10"/><text class="texte" x="135" y="200.5" font-size="13" text-anchor="middle">3</text>
          <rect class="point" x="178" y="130" width="20" height="40"/><path class="trait" d="M178 170L198 130"/><circle class="point" cx="188" cy="190" r="10"/><text class="texte" x="188" y="194.5" font-size="13" text-anchor="middle">4</text>
          <path class="pointille" d="M212 150V178"/><circle class="point" cx="212" cy="188" r="10"/><text class="texte" x="212" y="192.5" font-size="13" text-anchor="middle">5</text>
          <rect class="point" x="230" y="130" width="20" height="40"/><path class="trait" d="M230 170L250 130"/><circle class="point" cx="240" cy="190" r="10"/><text class="texte" x="240" y="194.5" font-size="13" text-anchor="middle">6</text>
          <circle class="point" cx="280" cy="150" r="12"/><path class="trait" d="M273.4 140L292 150L273.4 160"/><circle class="point" cx="74" cy="70" r="12"/><path class="trait" d="M80.6 80L62 70L80.6 60"/>
          <circle class="point" cx="112" cy="150" r="4"/><text class="texte" x="112" y="122" font-size="13" text-anchor="middle">E'</text><circle class="point" cx="162" cy="150" r="4"/><text class="texte" x="162" y="122" font-size="13" text-anchor="middle">E''</text>
          <circle class="point" cx="318" cy="150" r="4"/><text class="texte" x="318" y="136" font-size="13" text-anchor="middle">S</text><circle class="point" cx="326" cy="70" r="4"/><text class="texte" x="326" y="56" font-size="13" text-anchor="middle">I</text><circle class="point" cx="108" cy="70" r="4"/><text class="texte" x="108" y="56" font-size="13" text-anchor="middle">R</text>
          <text class="texte" x="0" y="124" font-size="13">E</text>
          <text class="texte-doux" x="4" y="30" font-size="13">Rejet</text><text class="texte-doux" x="356" y="30" font-size="13" text-anchor="end">Reprise</text>
          <text class="texte-doux" x="356" y="196" font-size="13" text-anchor="end">Soufflage</text><text class="texte-doux" x="4" y="214" font-size="13">Air neuf</text>
        </svg><figcaption>E : air extérieur. E' : après la batterie 2. E'' : après la roue. S : air soufflé. I : air repris dans la salle. R : air rejeté.</figcaption></figure><p>Centrale tout air neuf, 1 080 m³/h au soufflage et à la reprise. Salle : 60 personnes. Air soufflé à la température de la salle.</p><table><thead><tr><th>Batterie</th><th>Période</th><th>Fonction</th></tr></thead><tbody><tr><td>2</td><td>Hiver</td><td>Amène l'air à 3 °C quand il gèle dehors</td></tr><tr><td>4</td><td>Hiver</td><td>Termine le chauffage de l'air</td></tr><tr><td>6</td><td>Été</td><td>Refroidit l'air</td></tr></tbody></table><p>Débit minimal d'air neuf imposé pour une salle de réunion : 18 m³/h par personne.</p>`
    },
    {
      titre: 'Document 5. États de l\'air en hiver',
      html: '<p>Hiver de base : extérieur à −4 °C et 90 %, salle à 20 °C et 50 %. La roue échange de la chaleur et de l\'humidité avec une efficacité de 80 % sur les deux. Volume spécifique de l\'air soufflé : 0,84 m³/kg.</p><table><thead><tr><th>État</th><th>θ (°C)</th><th>r (g/kg)</th></tr></thead><tbody><tr><td>E : air extérieur</td><td>−4</td><td>2,43</td></tr><tr><td>E\' : après la batterie 2</td><td>3</td><td>2,43</td></tr><tr><td>I : air de la salle</td><td>20</td><td>7,29</td></tr></tbody></table><p>Variante sans la batterie 2, calculée par le bureau d\'études :</p><table><thead><tr><th>État</th><th>θ (°C)</th><th>HR (%)</th><th>r (g/kg)</th><th>h (kJ/kg)</th></tr></thead><tbody><tr><td>E = E\'</td><td>−4</td><td>90</td><td>2,43</td><td>2,1</td></tr><tr><td>E\'\'</td><td>15,2</td><td>59</td><td>6,32</td><td>31,3</td></tr><tr><td>S</td><td>20</td><td>43</td><td>6,32</td><td>36,2</td></tr><tr><td>I</td><td>20</td><td>50</td><td>7,29</td><td>38,6</td></tr><tr><td>R</td><td>0,8</td><td>85</td><td>3,41</td><td>9,4</td></tr></tbody></table><p>La température de rosée de l\'air de la salle est de 9,3 °C.</p>'
    },
    {
      titre: 'Document 6. Raccordement de la batterie chaude',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 196" role="img" aria-labelledby="gc19-hyd-t gc19-hyd-d">
          <title id="gc19-hyd-t">Raccordement de la batterie chaude avec une vanne à trois voies</title>
          <desc id="gc19-hyd-d">La pompe 37 envoie l'eau vers la batterie. Une dérivation relie l'aller à une vanne à trois voies placée sur le retour. Une sonde de soufflage est reliée à la vanne par un régulateur.</desc>
          <path class="trait" d="M20 60H250V84M250 136V160H20M150 60V160"/>
          <circle class="point" cx="74" cy="60" r="11"/><path class="trait" d="M68 50.9L85 60L68 69.1"/><text class="texte" x="74" y="38" font-size="13" text-anchor="middle">37</text>
          <rect class="point" x="234" y="84" width="32" height="52"/><path class="trait" d="M234 136L266 84"/>
          <path class="point" d="M150 160L141 154L141 166Z"/><path class="point" d="M150 160L159 166L159 154Z"/><path class="point" d="M150 160L156 151L144 151Z"/><path class="pointille" d="M150 166V180H308V122"/>
          <path class="trait" d="M36 56L43 60L36 64"/><path class="trait" d="M196 56L203 60L196 64"/><path class="trait" d="M204 164L197 160L204 156"/><path class="trait" d="M64 164L57 160L64 156"/><path class="trait" d="M154 106L150 113L146 106"/>
          <path class="trait-doux" d="M212 110H234M266 110H350"/><path class="trait-doux" d="M336 106L343 110L336 114"/>
          <circle class="point" cx="308" cy="110" r="4"/><text class="texte" x="308" y="96" font-size="13" text-anchor="middle">Sonde</text>
          <text class="texte" x="20" y="90" font-size="13">45 °C</text><text class="texte" x="20" y="146" font-size="13">39 °C</text>
          <text class="texte-doux" x="354" y="66" font-size="13" text-anchor="end">Air soufflé</text>
          <text class="texte" x="138" y="115" font-size="13" text-anchor="end">Dérivation</text>
        </svg><figcaption>Débit de la pompe 37 : 0,4 kg/s. Pertes de charge de la batterie et de ses tuyaux à ce débit : 35 kPa. Eau : c = 4,18 kJ/(kg·K), ρ = 1 000 kg/m³. On prendra 9,81 kPa pour 1 m de hauteur d'eau.</figcaption></figure>`
    },
    {
      titre: 'Document 7. Circulateur à vitesse variable proposé en variante',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 330" role="img" aria-labelledby="gc19-circ-t gc19-circ-d">
          <title id="gc19-circ-t">Courbes du circulateur selon la tension de commande</title>
          <desc id="gc19-circ-d">Huit courbes donnent la hauteur manométrique en fonction du débit, pour des tensions de 3 à 10 volts. À 3 volts, la hauteur est d'environ 1,2 mètre. À 10 volts, elle est d'environ 4,9 mètres.</desc>
          <path class="axe" d="M44 20V286H352"/>
          <path class="axe" opacity="0.35" d="M88.4 30V286M132.8 30V286M177.2 30V286M221.6 30V286M266.1 30V286M310.5 30V286M44 234.8H310.5M44 183.6H310.5M44 132.4H310.5M44 81.2H310.5M44 30H310.5"/>
          <path class="axe" d="M44 286v4"/>
          <text class="texte-doux" x="44" y="304" font-size="13" text-anchor="middle">0</text>
          <path class="axe" d="M88.4 286v4"/>
          <text class="texte-doux" x="88.4" y="304" font-size="13" text-anchor="middle">0,5</text>
          <path class="axe" d="M132.8 286v4"/>
          <text class="texte-doux" x="132.8" y="304" font-size="13" text-anchor="middle">1</text>
          <path class="axe" d="M177.2 286v4"/>
          <text class="texte-doux" x="177.2" y="304" font-size="13" text-anchor="middle">1,5</text>
          <path class="axe" d="M221.6 286v4"/>
          <text class="texte-doux" x="221.6" y="304" font-size="13" text-anchor="middle">2</text>
          <path class="axe" d="M266.1 286v4"/>
          <text class="texte-doux" x="266.1" y="304" font-size="13" text-anchor="middle">2,5</text>
          <path class="axe" d="M310.5 286v4"/>
          <text class="texte-doux" x="310.5" y="304" font-size="13" text-anchor="middle">3</text>
          <path class="axe" d="M44 286h-4"/>
          <text class="texte-doux" x="37" y="290.5" font-size="13" text-anchor="end">0</text>
          <path class="axe" d="M44 234.8h-4"/>
          <text class="texte-doux" x="37" y="239.3" font-size="13" text-anchor="end">1</text>
          <path class="axe" d="M44 183.6h-4"/>
          <text class="texte-doux" x="37" y="188.1" font-size="13" text-anchor="end">2</text>
          <path class="axe" d="M44 132.4h-4"/>
          <text class="texte-doux" x="37" y="136.9" font-size="13" text-anchor="end">3</text>
          <path class="axe" d="M44 81.2h-4"/>
          <text class="texte-doux" x="37" y="85.7" font-size="13" text-anchor="end">4</text>
          <path class="axe" d="M44 30h-4"/>
          <text class="texte-doux" x="37" y="34.5" font-size="13" text-anchor="end">5</text>
          <text class="texte-doux" x="4" y="14" font-size="13">Hauteur manométrique (m)</text>
          <text class="texte-doux" x="350" y="323" font-size="13" text-anchor="end">Débit (m³/h)</text>
          <path class="trait" d="M44 223L66.2 223.2L88.4 223.9L110.6 225L132.8 226.6L155 228.6L177.2 231.1L199.4 234L221.6 237.4L243.9 241.2L266.1 245.4L288.3 250.1L310.5 255.3"/>
          <text class="texte" x="314.5" y="259.8" font-size="13">3 V</text>
          <path class="trait" d="M44 203.7L66.2 204L88.4 204.6L110.6 205.8L132.8 207.3L155 209.3L177.2 211.8L199.4 214.7L221.6 218.1L243.9 221.9L266.1 226.1L288.3 230.8L310.5 236"/>
          <text class="texte" x="314.5" y="240.5" font-size="13">4 V</text>
          <path class="trait" d="M44 181.9L66.2 182.1L88.4 182.8L110.6 183.9L132.8 185.5L155 187.5L177.2 190L199.4 192.9L221.6 196.2L243.9 200L266.1 204.3L288.3 209L310.5 214.2"/>
          <text class="texte" x="314.5" y="218.7" font-size="13">5 V</text>
          <path class="trait" d="M44 157.5L66.2 157.7L88.4 158.4L110.6 159.5L132.8 161.1L155 163.1L177.2 165.5L199.4 168.5L221.6 171.8L243.9 175.6L266.1 179.9L288.3 184.6L310.5 189.7"/>
          <text class="texte" x="314.5" y="194.2" font-size="13">6 V</text>
          <path class="trait" d="M44 130.5L66.2 130.7L88.4 131.4L110.6 132.5L132.8 134.1L155 136.1L177.2 138.6L199.4 141.5L221.6 144.8L243.9 148.6L266.1 152.9L288.3 157.6L310.5 162.7"/>
          <text class="texte" x="314.5" y="167.2" font-size="13">7 V</text>
          <path class="trait" d="M44 100.9L66.2 101.2L88.4 101.8L110.6 102.9L132.8 104.5L155 106.5L177.2 109L199.4 111.9L221.6 115.3L243.9 119.1L266.1 123.3L288.3 128L310.5 133.2"/>
          <text class="texte" x="314.5" y="137.7" font-size="13">8 V</text>
          <path class="trait" d="M44 68.8L66.2 69L88.4 69.7L110.6 70.8L132.8 72.4L155 74.4L177.2 76.9L199.4 79.8L221.6 83.1L243.9 86.9L266.1 91.2L288.3 95.9L310.5 101.1"/>
          <text class="texte" x="314.5" y="105.6" font-size="13">9 V</text>
          <path class="trait" d="M44 34.1L66.2 34.3L88.4 35L110.6 36.1L132.8 37.7L155 39.7L177.2 42.2L199.4 45.1L221.6 48.4L243.9 52.2L266.1 56.5L288.3 61.2L310.5 66.4"/>
          <text class="texte" x="314.5" y="70.9" font-size="13">10 V</text>
        </svg><figcaption>Courbes simplifiées. La vitesse vaut 1 400 tr/min à 3 V et augmente de 200 tr/min par volt. En dessous de 3 V, le moteur est arrêté.</figcaption></figure>`
    },
    {
      titre: 'Document 8. Modules d\'entrées et de sorties de l\'armoire',
      html: '<p>Armoire actuelle : 19 sorties tout ou rien utilisées et 2 sorties analogiques libres. Chaque vanne à trois voies a un moteur commandé par deux sorties tout ou rien, une pour ouvrir et une pour fermer. Chaque circulateur utilise une sortie tout ou rien pour sa mise en marche.</p><table><thead><tr><th>Module</th><th>Voies</th></tr></thead><tbody><tr><td>Type A</td><td>4 sorties tout ou rien</td></tr><tr><td>Type B</td><td>2 entrées analogiques et 2 sorties analogiques</td></tr></tbody></table>'
    },
    {
      titre: 'Document 9. Ventilo-convecteur à deux tubes',
      html: `<figure class="al-figure"><svg viewBox="0 0 360 190" role="img" aria-labelledby="gc19-vc-t gc19-vc-d">
          <title id="gc19-vc-t">Raccordement d'un ventilo-convecteur à deux tubes</title>
          <desc id="gc19-vc-d">Une seule batterie reçoit de l'eau chaude l'hiver ou de l'eau froide l'été. Une vanne motorisée est commandée par le régulateur 3. Le régulateur reçoit la sonde d'ambiance et le thermostat 6 fixé sur le tuyau d'arrivée.</desc>
          <path class="trait" d="M10 90H240M240 140H10"/><rect class="point" x="240" y="76" width="28" height="78"/><path class="trait" d="M240 154L268 76"/>
          <path class="trait" d="M26 86L33 90L26 94"/><path class="trait" d="M34 144L27 140L34 136"/>
          <circle class="point" cx="90" cy="90" r="4"/><path class="pointille" d="M90 86V68M90 48V30H150M190 46V84M230 30H320V58"/><circle class="point" cx="90" cy="58" r="10"/><text class="texte" x="90" y="62.5" font-size="13" text-anchor="middle">6</text>
          <path class="point" d="M190 90L181 84L181 96Z"/><path class="point" d="M190 90L199 96L199 84Z"/>
          <rect class="point" x="150" y="14" width="80" height="32"/><text class="texte" x="190" y="35" font-size="13" text-anchor="middle">3</text>
          <circle class="point" cx="320" cy="64" r="4"/><text class="texte" x="320" y="86" font-size="13" text-anchor="middle">Sonde</text><text class="texte" x="320" y="103" font-size="13" text-anchor="middle">d'ambiance</text>
          <text class="texte-doux" x="10" y="118" font-size="13">Aller et retour</text>
          <text class="texte-doux" x="254" y="174" font-size="13" text-anchor="middle">Batterie</text>
        </svg><figcaption>3 : régulateur. 6 : thermostat fixé sur le tuyau d'arrivée d'eau. Eau à 45 °C / 39 °C l'hiver et 7 °C / 12 °C l'été.</figcaption></figure><table><thead><tr><th>Réglage du régulateur</th><th>Hiver</th><th>Été</th></tr></thead><tbody><tr><td>Consigne : vanne fermée à</td><td>20 °C</td><td>26 °C</td></tr><tr><td>Bande proportionnelle</td><td>4 °C</td><td>3 °C</td></tr></tbody></table>`
    }
  ],
  parties: [
    {
      titre: 'Production de chaleur et de froid',
      intro: 'La pompe à chaleur couvre le chauffage en hiver et le rafraîchissement en été. L\'eau est distribuée à 45 °C / 39 °C ou à 7 °C / 12 °C.',
      questions: [
        {
          enonce: 'Le dossier précise que le bâtiment est un ERP et que les travaux doivent respecter le CCTP.<br/><br/><strong>Donne la signification de ces deux sigles et explique-les en une phrase chacun.</strong>',
          points: 0.5,
          correction: [
            '<strong>CCTP</strong> : cahier des clauses techniques particulières. Il décrit les travaux à faire, le matériel demandé, les performances et les conditions de mise en œuvre pour chaque lot.',
            '<strong>ERP</strong> : établissement recevant du public. Des personnes extérieures y sont admises. Des règles particulières de sécurité incendie et d\'accessibilité s\'y appliquent, selon l\'activité et le nombre de personnes.'
          ]
        },
        {
          enonce: '<strong>Donne le nom et la fonction des éléments 1, 2 et 3.</strong>',
          documents: [0],
          points: 0.75,
          correction: [
            '<table><thead><tr><th>Repère</th><th>Nom</th><th>Fonction</th></tr></thead><tbody><tr><td>1</td><td>Échangeur à plaques</td><td>Transmet la chaleur entre l\'eau glycolée, protégée du gel en toiture, et l\'eau du bâtiment, sans les mélanger</td></tr><tr><td>2</td><td>Compteur d\'énergie thermique</td><td>Mesure l\'énergie fournie au bâtiment, à partir du débit et de l\'écart de température</td></tr><tr><td>3</td><td>Ballon tampon</td><td>Augmente le volume d\'eau de l\'installation et sépare le circuit de production de la distribution</td></tr></tbody></table>'
          ]
        },
        {
          enonce: '<strong>Explique ce qui arriverait à la pompe à chaleur si l\'élément 3 n\'existait pas.</strong>',
          documents: [0],
          points: 0.5,
          correction: [
            'Le volume d\'eau serait faible. Quand peu de locaux demandent du froid ou de la chaleur, la température de l\'eau atteindrait très vite la consigne.',
            'Les compresseurs démarreraient et s\'arrêteraient sans cesse : on parle de courts cycles. Ils s\'useraient plus vite, la consommation augmenterait et la température de l\'eau serait instable.',
            'Le ballon permet aussi de garder un débit suffisant dans la pompe à chaleur quand les vannes des émetteurs se ferment.'
          ]
        },
        {
          enonce: '<strong>Justifie le raccordement de la pompe 38 en partie basse de l\'élément 3.</strong>',
          documents: [0],
          points: 0.5,
          correction: [
            'L\'eau froide est plus dense que l\'eau tiède. Dans le ballon, l\'eau se range par couches : la plus froide en bas, la plus chaude en haut. C\'est la stratification.',
            'La pompe 38 alimente les batteries froides. En prenant l\'eau en bas, elle leur envoie l\'eau la plus froide. Pour la même raison, la pompe 37 prend l\'eau chaude en haut.'
          ]
        },
        {
          enonce: '<strong>Calcule la puissance d\'un étage en froid et le nombre d\'étages nécessaires pour les besoins d\'été. Explique comment la puissance est modulée et quelle grandeur est réglée. Propose enfin un graphe de fonctionnement en fonction de la température de retour d\'eau.</strong>',
          documents: [0],
          points: 1.25,
          correction: [
            'Puissance d\'un étage : $$\\begin{aligned} P_1 &= \\dfrac{154{,}7}{4} = 38{,}7\\ \\text{kW} \\end{aligned}$$',
            'Nombre d\'étages pour 55 kW : $$\\begin{aligned} N &= \\dfrac{55}{38{,}7} = 1{,}4 \\end{aligned}$$Un étage ne suffit pas et deux étages donnent 77 kW. La machine alternera donc entre un et deux étages.',
            'Les compresseurs démarrent ou s\'arrêtent l\'un après l\'autre, en cascade. Chaque compresseur est en tout ou rien : la puissance varie par paliers de 25 %. Une temporisation évite deux démarrages en même temps.',
            'La grandeur réglée est la température de l\'eau. En froid, plus l\'eau revient chaude, plus la demande est grande.',
            `<figure class="al-figure"><svg viewBox="0 0 360 260" role="img" aria-labelledby="gc19-et-t gc19-et-d">
                <title id="gc19-et-t">Puissance frigorifique en fonction de la température de retour d'eau</title>
                <desc id="gc19-et-d">En montée, les étages démarrent à 9, 10, 11 et 12 °C. En descente, ils s'arrêtent à 11, 10, 9 et 8 °C.</desc>
                <path class="axe" d="M44 20V216H352"/>
                <path class="axe" d="M94.3 216v4"/>
                <text class="texte-doux" x="94.3" y="234" font-size="13" text-anchor="middle">8</text>
                <path class="axe" d="M144.7 216v4"/>
                <text class="texte-doux" x="144.7" y="234" font-size="13" text-anchor="middle">9</text>
                <path class="axe" d="M195 216v4"/>
                <text class="texte-doux" x="195" y="234" font-size="13" text-anchor="middle">10</text>
                <path class="axe" d="M245.3 216v4"/>
                <text class="texte-doux" x="245.3" y="234" font-size="13" text-anchor="middle">11</text>
                <path class="axe" d="M295.7 216v4"/>
                <text class="texte-doux" x="295.7" y="234" font-size="13" text-anchor="middle">12</text>
                <path class="axe" d="M44 216h-4"/>
                <text class="texte-doux" x="37" y="220.5" font-size="13" text-anchor="end">0</text>
                <path class="axe" d="M44 173.7h-4"/>
                <text class="texte-doux" x="37" y="178.2" font-size="13" text-anchor="end">25</text>
                <path class="axe" d="M44 131.5h-4"/>
                <text class="texte-doux" x="37" y="136" font-size="13" text-anchor="end">50</text>
                <path class="axe" d="M44 89.2h-4"/>
                <text class="texte-doux" x="37" y="93.7" font-size="13" text-anchor="end">75</text>
                <path class="axe" d="M44 46.9h-4"/>
                <text class="texte-doux" x="37" y="51.4" font-size="13" text-anchor="end">100</text>
                <text class="texte-doux" x="4" y="14" font-size="13">Puissance (%)</text>
                <text class="texte-doux" x="350" y="253" font-size="13" text-anchor="end">Température de retour d'eau (°C)</text>
                <path class="trait" d="M44 216L144.7 216L144.7 173.7L195 173.7L195 131.5L245.3 131.5L245.3 89.2L295.7 89.2L295.7 46.9L346 46.9"/>
                <path class="pointille" d="M295.7 46.9L245.3 46.9L245.3 89.2L195 89.2L195 131.5L144.7 131.5L144.7 173.7L94.3 173.7L94.3 216"/>
                <text class="texte" x="275.5" y="155.1" font-size="13" text-anchor="middle">Montée</text>
                <text class="texte" x="149.7" y="70.6" font-size="13" text-anchor="middle">Descente</text>
                <path class="trait-doux" d="M242.8 148.4L222.7 133.1M169.8 77.3L215.1 87.5"/>
              </svg><figcaption>Exemple de réglage : chaque étage a un différentiel de 1 °C. D'autres seuils sont acceptables, si les étages sont décalés et si chacun a un différentiel.</figcaption></figure>`
          ]
        },
        {
          enonce: 'La pompe à chaleur a un contrôleur de débit sur son circuit d\'eau.<br/><br/><strong>Donne sa fonction, cite deux pannes qu\'il permet de détecter et indique les actions de l\'automate quand il se déclenche.</strong>',
          points: 0.75,
          correction: [
            'Il vérifie que l\'eau circule avec un débit suffisant dans l\'échangeur de la pompe à chaleur.',
            'Pannes détectées : pompe arrêtée ou en défaut, vanne fermée, filtre bouché, présence d\'air ou manque d\'eau.',
            'Sans débit en mode froid, l\'eau pourrait geler dans l\'échangeur et le casser. En mode chaud, la pression de condensation monterait trop.',
            'Actions : arrêter les compresseurs ou empêcher leur démarrage, puis envoyer une alarme à la supervision. Le redémarrage n\'a lieu qu\'après le retour du débit et la vérification de la cause.'
          ]
        }
      ]
    },
    {
      titre: 'Chauffe-eau solaire',
      intro: 'La commune hésite entre un chauffe-eau solaire avec appoint électrique et un chauffe-eau tout électrique.',
      questions: [
        {
          enonce: '<strong>Calcule le coût TTC de la solution solaire, le montant de la subvention, puis le surcoût par rapport à la solution tout électrique.</strong>',
          documents: [1],
          points: 1,
          correction: [
            'Coût TTC : $$\\begin{aligned} C &= 6\\,120 \\times 1{,}20 \\\\[8pt] C &= 7\\,344\\ \\text{€} \\end{aligned}$$',
            'Subvention : $$\\begin{aligned} S_u &= 4\\,900 \\times 0{,}30 \\\\[8pt] S_u &= 1\\,470\\ \\text{€} \\end{aligned}$$',
            'Surcoût : $$\\begin{aligned} \\Delta C &= 7\\,344 - 1\\,470 - 3\\,200 \\\\[8pt] \\Delta C &= 2\\,674\\ \\text{€} \\end{aligned}$$',
            'Après subvention, la solution solaire coûte 2 674 € TTC de plus.'
          ]
        },
        {
          enonce: '<strong>Calcule la part des besoins couverte par le soleil sur l\'année et l\'économie annuelle d\'électricité en euros. Dis pourquoi on utilise les apports utiles et non tout ce que captent les panneaux.</strong>',
          documents: [1],
          points: 0.75,
          correction: [
            '$$\\begin{aligned} f &= \\dfrac{3\\,931}{5\\,888} = 0{,}668 \\end{aligned}$$Le soleil couvre environ 67 % des besoins de l\'année.',
            '$$\\begin{aligned} G &= 3\\,931 \\times 0{,}14 \\\\[8pt] G &= 550{,}34\\ \\text{€ par an} \\end{aligned}$$La commune économise environ 550 € par an.',
            'En été, les capteurs peuvent fournir plus que les besoins. Cette chaleur en trop n\'est pas consommée : elle ne remplace pas d\'électricité.'
          ]
        },
        {
          enonce: 'La commune accepte la solution solaire si le temps de retour est inférieur à 5 ans.<br/><br/><strong>Calcule le temps de retour et conclus.</strong>',
          documents: [1],
          points: 0.5,
          correction: [
            '$$\\begin{aligned} t &= \\dfrac{\\Delta C}{G} = \\dfrac{2\\,674}{550{,}34} \\\\[8pt] t &= 4{,}9\\ \\text{ans} \\end{aligned}$$',
            '4,9 ans est inférieur à 5 ans : l\'objectif est atteint, de peu. Le calcul ne compte ni l\'entretien ni la consommation de la pompe, qui allongent un peu ce temps. Une hausse du prix de l\'électricité le raccourcirait.'
          ]
        },
        {
          enonce: '<strong>Propose une logique de marche et d\'arrêt de la pompe solaire à partir des températures TC et TB.</strong>',
          documents: [2],
          points: 0.5,
          correction: [
            'La pompe démarre quand TC dépasse TB d\'un écart suffisant, par exemple 6 à 8 °C. Les capteurs peuvent alors chauffer le ballon.',
            'Elle s\'arrête quand cet écart devient trop faible, par exemple 2 à 4 °C. Le fluide n\'apporterait presque plus rien et risquerait de refroidir le ballon.',
            'Elle s\'arrête aussi quand le ballon atteint sa température maximale de 90 °C. Les deux seuils différents évitent des démarrages trop fréquents.'
          ]
        },
        {
          enonce: '<strong>Nomme l\'élément 4 et explique pourquoi il est indispensable ici.</strong>',
          documents: [2],
          points: 0.5,
          correction: [
            'C\'est un <strong>mitigeur thermostatique</strong>. Il mélange l\'eau chaude du ballon avec de l\'eau froide pour distribuer une eau à température constante.',
            'L\'eau du ballon peut atteindre 90 °C en été. Sans mitigeur, les usagers risqueraient de graves brûlures.'
          ]
        }
      ]
    },
    {
      titre: 'Centrale d\'air de la salle du conseil',
      intro: 'La centrale renouvelle l\'air de la salle. Une roue récupère la chaleur et l\'humidité de l\'air repris.',
      questions: [
        {
          enonce: '<strong>Justifie le débit de la centrale à partir de l\'occupation de la salle.</strong>',
          documents: [3],
          points: 0.5,
          correction: [
            '$$\\begin{aligned} q_v &= 60 \\times 18 \\\\[8pt] q_v &= 1\\,080\\ \\text{m³/h} \\end{aligned}$$Le débit de la centrale, 1 080 m³/h, est égal au débit minimal imposé quand la salle est pleine.'
          ]
        },
        {
          enonce: 'La salle est souvent peu occupée. On veut adapter le débit au nombre de personnes grâce au taux de CO₂.<br/><br/><strong>Indique les éléments à ajouter et leur emplacement, puis explique le fonctionnement.</strong>',
          documents: [3],
          points: 0.5,
          correction: [
            'Une sonde de CO₂ sur la gaine de reprise ou dans la salle, un régulateur, et un variateur de vitesse sur chacun des deux ventilateurs.',
            'Le régulateur compare le taux de CO₂ à la consigne. Quand le taux monte, il augmente la vitesse des ventilateurs. Quand la salle se vide, il la réduit jusqu\'à un débit minimal. On consomme moins d\'électricité et on traite moins d\'air neuf.'
          ]
        },
        {
          enonce: '<strong>Donne le nom et la fonction des éléments 1, 2 et 3.</strong>',
          documents: [3],
          points: 0.75,
          correction: [
            '<table><thead><tr><th>Repère</th><th>Nom</th><th>Fonction</th></tr></thead><tbody><tr><td>1</td><td>Pressostat différentiel</td><td>Mesure la perte de charge du filtre et signale son encrassement</td></tr><tr><td>2</td><td>Batterie de préchauffage à eau chaude</td><td>Amène l\'air neuf à 3 °C pour limiter le risque de givre sur la roue</td></tr><tr><td>3</td><td>Roue de récupération</td><td>Transmet la chaleur et l\'humidité de l\'air repris à l\'air neuf</td></tr></tbody></table>'
          ]
        },
        {
          enonce: 'L\'élément 5 est un thermostat placé juste après la batterie chaude.<br/><br/><strong>Explique son rôle et liste les actions de l\'automate quand il se déclenche.</strong>',
          documents: [3],
          points: 0.5,
          correction: [
            'C\'est le <strong>thermostat antigel</strong>. Si l\'air devient trop froid, l\'eau contenue dans la batterie peut geler et percer les tubes.',
            'Actions : arrêter les ventilateurs, fermer le registre d\'air neuf, ouvrir en grand la vanne d\'eau chaude et maintenir la pompe en marche, envoyer une alarme. Le réarmement est manuel, après vérification.'
          ]
        },
        {
          enonce: 'Un contrôleur de débit d\'air doit être ajouté sur la centrale. Il n\'autorise l\'alimentation en eau des batteries que si l\'air circule.<br/><br/><strong>Justifie cette sécurité, pour la batterie chaude et pour la batterie froide.</strong>',
          documents: [3],
          points: 0.5,
          correction: [
            'Si le ventilateur est arrêté ou si sa courroie est cassée, l\'air ne circule plus dans les batteries.',
            'Batterie chaude : la température monte autour de la batterie et peut abîmer les filtres et les composants voisins.',
            'Batterie froide : l\'air immobile se refroidit beaucoup. L\'eau se condense dans le caisson, et au redémarrage des gouttes peuvent partir dans la gaine. On chauffe ou on refroidit aussi de l\'eau pour rien.'
          ]
        },
        {
          enonce: '<strong>Cite deux documents techniques de la centrale d\'air qui doivent figurer dans le dossier des ouvrages exécutés.</strong>',
          points: 0.5,
          correction: [
            'Par exemple la notice de fonctionnement et d\'entretien, et le schéma électrique de l\'armoire. On accepte aussi : fiche technique du matériel installé, procès-verbal de mise en service avec les débits mesurés, plan d\'exécution, liste des pièces de rechange.'
          ]
        },
        {
          enonce: 'On étudie l\'hiver de base, avec la batterie 2 en service.<br/><br/><strong>Calcule la température et l\'humidité absolue de l\'air après la roue (E\'\') et de l\'air rejeté (R). Calcule ensuite la puissance des batteries 2 et 4.</strong> Les deux débits d\'air sont égaux. Aide : pour un chauffage sans apport d\'eau, $\\Delta h \\approx 1{,}01 \\times \\Delta\\theta$.',
          documents: [3, 4],
          points: 1.25,
          correction: [
            'Air après la roue : $$\\begin{aligned} \\theta_{E\'\'} &= 3 + 0{,}80 \\times (20 - 3) \\\\[8pt] \\theta_{E\'\'} &= 16{,}6\\ \\text{°C} \\\\[8pt] r_{E\'\'} &= 2{,}43 + 0{,}80 \\times (7{,}29 - 2{,}43) \\\\[8pt] r_{E\'\'} &= 6{,}32\\ \\text{g/kg} \\end{aligned}$$',
            'Air rejeté. Les débits sont égaux : l\'air repris perd ce que l\'air neuf gagne.$$\\begin{aligned} \\theta_R &= 20 - (16{,}6 - 3) = 6{,}4\\ \\text{°C} \\\\[8pt] r_R &= 7{,}29 - (6{,}32 - 2{,}43) \\\\[8pt] r_R &= 3{,}40\\ \\text{g/kg} \\end{aligned}$$',
            'Débit massique d\'air : $$\\begin{aligned} q_m &= \\dfrac{1\\,080}{3\\,600 \\times 0{,}84} \\\\[8pt] q_m &= 0{,}357\\ \\text{kg/s} \\end{aligned}$$',
            'Batterie 2, de −4 à 3 °C : $$\\begin{aligned} P_2 &= 0{,}357 \\times 1{,}01 \\times 7 \\\\[8pt] P_2 &= 2{,}5\\ \\text{kW} \\end{aligned}$$',
            'Batterie 4, de 16,6 à 20 °C : $$\\begin{aligned} P_4 &= 0{,}357 \\times 1{,}01 \\times 3{,}4 \\\\[8pt] P_4 &= 1{,}2\\ \\text{kW} \\end{aligned}$$',
            'Les deux batteries fournissent 3,7 kW au total. Sans roue, il faudrait environ 8,7 kW pour passer de −4 à 20 °C.'
          ]
        },
        {
          enonce: 'Le bureau d\'études a finalement supprimé la batterie 2.<br/><br/><strong>Dis si du givre peut apparaître avec la batterie 2, puis sans elle. Explique pourquoi la roue ne sera pas bouchée par le givre, même sans batterie 2.</strong>',
          documents: [3, 4],
          points: 1,
          correction: [
            'Avec la batterie 2 : l\'air le plus froid qui touche la roue est à 3 °C et l\'air rejeté est à 6,4 °C. Rien ne descend sous 0 °C, donc le givre ne peut pas se former.',
            'Sans la batterie 2 : l\'air rejeté est à 0,8 °C et la roue touche de l\'air à −4 °C. Sa surface descend sous la température de rosée de l\'air de la salle, 9,3 °C, et par endroits sous 0 °C. De l\'eau peut s\'y condenser et givrer.',
            'La roue tourne : la partie refroidie passe ensuite dans l\'air de la salle à 20 °C. Le givre éventuel fond et l\'humidité repart avec l\'air neuf, qui est sec. Il ne s\'accumule donc pas.'
          ]
        },
        {
          enonce: 'La centrale est reliée à la supervision. Les points sont : une sonde de CO₂, une sonde de température de soufflage, une sonde de température extérieure, deux variateurs commandés en 0-10 V, trois pressostats de filtre, un thermostat antigel, deux contacts de défaut des ventilateurs, deux registres en tout ou rien, et deux vannes à trois voies ayant chacune une commande d\'ouverture et une commande de fermeture.<br/><br/><strong>Établis le bilan des entrées et des sorties.</strong>',
          points: 1,
          correction: [
            '<table><thead><tr><th>Voie</th><th>Points</th><th>Nombre</th></tr></thead><tbody><tr><td>Entrées analogiques</td><td>CO₂, température de soufflage, température extérieure</td><td>3</td></tr><tr><td>Entrées tout ou rien</td><td>3 pressostats, 1 antigel, 2 défauts</td><td>6</td></tr><tr><td>Sorties analogiques</td><td>2 variateurs</td><td>2</td></tr><tr><td>Sorties tout ou rien</td><td>2 registres, 2 vannes × 2 commandes</td><td>6</td></tr></tbody></table>',
            'Il faut 17 voies au total. Une vanne à moteur « 3 points » utilise deux sorties tout ou rien, et non une sortie analogique.'
          ]
        }
      ]
    },
    {
      titre: 'Puissance de la batterie chaude',
      intro: 'La pompe 37 alimente seulement la batterie chaude. On compare la vanne à trois voies avec une variante : une pompe à vitesse variable, sans vanne.',
      questions: [
        {
          enonce: '<strong>Calcule la puissance nominale de la batterie. Indique la grandeur réglée par la vanne à trois voies et ce qu\'elle fait varier dans la batterie.</strong>',
          documents: [5],
          points: 0.75,
          correction: [
            '$$\\begin{aligned} P &= q_m \\times c \\times \\Delta\\theta \\\\[8pt] P &= 0{,}4 \\times 4{,}18 \\times (45 - 39) \\\\[8pt] P &= 10{,}0\\ \\text{kW} \\end{aligned}$$',
            'La grandeur réglée est la température de l\'air soufflé.',
            'La vanne fait varier le <strong>débit d\'eau</strong> dans la batterie. L\'eau qui ne passe pas dans la batterie prend la dérivation. La température d\'arrivée reste à 45 °C et le débit de la pompe reste presque constant.'
          ]
        },
        {
          enonce: '<strong>Donne deux avantages de la variante sans vanne, avec une pompe à vitesse variable.</strong>',
          points: 0.5,
          correction: [
            'La pompe consomme moins d\'électricité, car elle réduit sa vitesse quand la demande baisse. Avec la vanne, elle tourne toujours au débit nominal.',
            'L\'installation est plus simple : pas de vanne, pas de servomoteur, pas de dérivation. Il y a moins de matériel à acheter, à câbler et à entretenir.',
            'L\'eau revient aussi plus froide, sans mélange avec l\'eau de la dérivation, ce qui améliore le COP de la pompe à chaleur.'
          ]
        },
        {
          enonce: '<strong>Dessine le schéma de principe de la régulation de la batterie dans la variante.</strong>',
          documents: [5],
          points: 0.5,
          correction: [
            `<figure class="al-figure"><svg viewBox="0 0 360 170" role="img" aria-labelledby="gc19-reg-t gc19-reg-d">
                <title id="gc19-reg-t">Régulation de la batterie par la vitesse de la pompe</title>
                <desc id="gc19-reg-d">Une sonde mesure la température de soufflage. Le régulateur la compare à la consigne et envoie un signal 0-10 volts au circulateur à vitesse variable qui alimente la batterie.</desc>
                <path class="trait" d="M20 100H220M220 140H20"/><rect class="point" x="220" y="86" width="30" height="68"/><path class="trait" d="M220 154L250 86"/>
                <circle class="point" cx="110" cy="100" r="11"/><path class="trait" d="M104 90.9L121 100L104 109.1"/><path class="trait" d="M46 96L53 100L46 104"/><path class="trait" d="M54 144L47 140L54 136"/>
                <path class="trait-doux" d="M250 120H350"/><path class="trait-doux" d="M336 116L343 120L336 124"/>
                <circle class="point" cx="300" cy="120" r="4"/><path class="pointille" d="M300 116V34H234M150 34H110V89"/>
                <rect class="point" x="150" y="20" width="84" height="28"/><text class="texte" x="192" y="38.5" font-size="13" text-anchor="middle">Régulateur</text>
                <text class="texte" x="56" y="74" font-size="13">0-10 V</text><text class="texte" x="300" y="142" font-size="13" text-anchor="middle">Sonde</text>
                <path class="trait" d="M192 4V20"/><text class="texte" x="200" y="14" font-size="13">Consigne</text>
              </svg><figcaption>La sonde mesure la température de soufflage. Le régulateur la compare à la consigne et commande la vitesse de la pompe.</figcaption></figure>`,
            'Si l\'air soufflé est trop froid, le régulateur augmente la tension : la pompe accélère et le débit dans la batterie augmente.'
          ]
        },
        {
          enonce: 'On imagine que la pompe soit commandée en tout ou rien.<br/><br/><strong>Dessine l\'allure de la température de soufflage au cours du temps et décris l\'effet sur les occupants.</strong>',
          points: 0.5,
          correction: [
            `<figure class="al-figure"><svg viewBox="0 0 360 200" role="img" aria-labelledby="gc19-pomp-t gc19-pomp-d">
                <title id="gc19-pomp-t">Température de soufflage avec une pompe en tout ou rien</title>
                <desc id="gc19-pomp-d">La température de soufflage monte et descend sans cesse autour de la consigne de 20 °C.</desc>
                <path class="axe" d="M44 20V156H352"/>
                <path class="axe" d="M44 93h-4"/>
                <text class="texte-doux" x="37" y="97.5" font-size="13" text-anchor="end">20</text>
                <text class="texte-doux" x="4" y="14" font-size="13">Température de soufflage (°C)</text>
                <text class="texte-doux" x="350" y="193" font-size="13" text-anchor="end">Temps</text>
                <path class="pointille" d="M44 93H346"/>
                <path class="trait" d="M44 134.1L47.6 128.5L51.2 120.5L54.9 110.5L58.5 99.3L62.1 87.7L65.7 76.5L69.4 66.4L73 58.1L76.6 52.3L80.2 49.3L83.9 49.3L87.5 52.3L91.1 58.2L94.7 66.5L98.4 76.6L102 87.8L105.6 99.4L109.2 110.6L112.9 120.5L116.5 128.6L120.1 134.1L123.7 136.9L127.4 136.5L131 133.2L134.6 127.1L138.2 118.6L141.8 108.3L145.5 97L149.1 85.4L152.7 74.3L156.3 64.6L160 56.8L163.6 51.5L167.2 49L170.8 49.7L174.5 53.3L178.1 59.7L181.7 68.4L185.3 78.8L189 90.1L192.6 101.7L196.2 112.7L199.8 122.3L203.5 129.9L207.1 134.9L210.7 137L214.3 136.1L218 132.2L221.6 125.6L225.2 116.7L228.8 106.1L232.4 94.7L236.1 83.1L239.7 72.3L243.3 62.8L246.9 55.5L250.6 50.7L254.2 48.9L257.8 50.2L261.4 54.4L265.1 61.2L268.7 70.3L272.3 81L275.9 92.5L279.6 104L283.2 114.8L286.8 124L290.4 131.1L294.1 135.6L297.7 137.1L301.3 135.6L304.9 131.1L308.6 123.9L312.2 114.7L315.8 103.9L319.4 92.4L323 80.9L326.7 70.2L330.3 61.2L333.9 54.3"/>
                <text class="texte" x="346" y="39.4" font-size="13" text-anchor="end">Consigne</text>
              </svg><figcaption>La température oscille autour de la consigne : on parle de pompage.</figcaption></figure>`,
            'Pompe en marche, la batterie chauffe trop : la température dépasse la consigne et la pompe s\'arrête. L\'air refroidit très vite car il traverse la batterie en continu, et la pompe repart.',
            'Les occupants reçoivent tour à tour de l\'air trop chaud et trop froid. Les démarrages répétés usent aussi la pompe.'
          ]
        },
        {
          enonce: '<strong>Convertis le débit nominal en m³/h et les pertes de charge en mètres d\'eau. Calcule trois autres points de la courbe du réseau, trace-la sur les courbes du circulateur et lis la tension de commande au débit nominal.</strong>',
          documents: [5, 6],
          points: 1,
          correction: [
            'Point nominal : $$\\begin{aligned} q_v &= \\dfrac{0{,}4 \\times 3\\,600}{1\\,000} = 1{,}44\\ \\text{m³/h} \\\\[8pt] H &= \\dfrac{35}{9{,}81} = 3{,}57\\ \\text{m} \\end{aligned}$$',
            'Les pertes de charge varient avec le carré du débit : $$\\begin{aligned} H &= 3{,}57 \\times \\left(\\dfrac{q_v}{1{,}44}\\right)^2 \\end{aligned}$$',
            '<table><thead><tr><th>Débit (m³/h)</th><th>0,5</th><th>1,0</th><th>1,44</th><th>1,6</th></tr></thead><tbody><tr><td>Hauteur (m)</td><td>0,43</td><td>1,72</td><td>3,57</td><td>4,41</td></tr></tbody></table>',
            `<figure class="al-figure"><svg viewBox="0 0 360 330" role="img" aria-labelledby="gc19-circ2-t gc19-circ2-d">
                <title id="gc19-circ2-t">Courbes du circulateur selon la tension de commande</title>
                <desc id="gc19-circ2-d">Huit courbes donnent la hauteur manométrique en fonction du débit, pour des tensions de 3 à 10 volts. À 3 volts, la hauteur est d'environ 1,2 mètre. À 10 volts, elle est d'environ 4,9 mètres. La courbe du réseau passe par 1,44 mètre cube par heure et 3,57 mètres.</desc>
                <path class="axe" d="M44 20V286H352"/>
                <path class="axe" opacity="0.35" d="M88.4 30V286M132.8 30V286M177.2 30V286M221.6 30V286M266.1 30V286M310.5 30V286M44 234.8H310.5M44 183.6H310.5M44 132.4H310.5M44 81.2H310.5M44 30H310.5"/>
                <path class="axe" d="M44 286v4"/>
                <text class="texte-doux" x="44" y="304" font-size="13" text-anchor="middle">0</text>
                <path class="axe" d="M88.4 286v4"/>
                <text class="texte-doux" x="88.4" y="304" font-size="13" text-anchor="middle">0,5</text>
                <path class="axe" d="M132.8 286v4"/>
                <text class="texte-doux" x="132.8" y="304" font-size="13" text-anchor="middle">1</text>
                <path class="axe" d="M177.2 286v4"/>
                <text class="texte-doux" x="177.2" y="304" font-size="13" text-anchor="middle">1,5</text>
                <path class="axe" d="M221.6 286v4"/>
                <text class="texte-doux" x="221.6" y="304" font-size="13" text-anchor="middle">2</text>
                <path class="axe" d="M266.1 286v4"/>
                <text class="texte-doux" x="266.1" y="304" font-size="13" text-anchor="middle">2,5</text>
                <path class="axe" d="M310.5 286v4"/>
                <text class="texte-doux" x="310.5" y="304" font-size="13" text-anchor="middle">3</text>
                <path class="axe" d="M44 286h-4"/>
                <text class="texte-doux" x="37" y="290.5" font-size="13" text-anchor="end">0</text>
                <path class="axe" d="M44 234.8h-4"/>
                <text class="texte-doux" x="37" y="239.3" font-size="13" text-anchor="end">1</text>
                <path class="axe" d="M44 183.6h-4"/>
                <text class="texte-doux" x="37" y="188.1" font-size="13" text-anchor="end">2</text>
                <path class="axe" d="M44 132.4h-4"/>
                <text class="texte-doux" x="37" y="136.9" font-size="13" text-anchor="end">3</text>
                <path class="axe" d="M44 81.2h-4"/>
                <text class="texte-doux" x="37" y="85.7" font-size="13" text-anchor="end">4</text>
                <path class="axe" d="M44 30h-4"/>
                <text class="texte-doux" x="37" y="34.5" font-size="13" text-anchor="end">5</text>
                <text class="texte-doux" x="4" y="14" font-size="13">Hauteur manométrique (m)</text>
                <text class="texte-doux" x="350" y="323" font-size="13" text-anchor="end">Débit (m³/h)</text>
                <path class="trait-doux" d="M44 223L66.2 223.2L88.4 223.9L110.6 225L132.8 226.6L155 228.6L177.2 231.1L199.4 234L221.6 237.4L243.9 241.2L266.1 245.4L288.3 250.1L310.5 255.3"/>
                <text class="texte" x="314.5" y="259.8" font-size="13">3 V</text>
                <path class="trait-doux" d="M44 203.7L66.2 204L88.4 204.6L110.6 205.8L132.8 207.3L155 209.3L177.2 211.8L199.4 214.7L221.6 218.1L243.9 221.9L266.1 226.1L288.3 230.8L310.5 236"/>
                <text class="texte" x="314.5" y="240.5" font-size="13">4 V</text>
                <path class="trait-doux" d="M44 181.9L66.2 182.1L88.4 182.8L110.6 183.9L132.8 185.5L155 187.5L177.2 190L199.4 192.9L221.6 196.2L243.9 200L266.1 204.3L288.3 209L310.5 214.2"/>
                <text class="texte" x="314.5" y="218.7" font-size="13">5 V</text>
                <path class="trait-doux" d="M44 157.5L66.2 157.7L88.4 158.4L110.6 159.5L132.8 161.1L155 163.1L177.2 165.5L199.4 168.5L221.6 171.8L243.9 175.6L266.1 179.9L288.3 184.6L310.5 189.7"/>
                <text class="texte" x="314.5" y="194.2" font-size="13">6 V</text>
                <path class="trait-doux" d="M44 130.5L66.2 130.7L88.4 131.4L110.6 132.5L132.8 134.1L155 136.1L177.2 138.6L199.4 141.5L221.6 144.8L243.9 148.6L266.1 152.9L288.3 157.6L310.5 162.7"/>
                <text class="texte" x="314.5" y="167.2" font-size="13">7 V</text>
                <path class="trait-doux" d="M44 100.9L66.2 101.2L88.4 101.8L110.6 102.9L132.8 104.5L155 106.5L177.2 109L199.4 111.9L221.6 115.3L243.9 119.1L266.1 123.3L288.3 128L310.5 133.2"/>
                <text class="texte" x="314.5" y="137.7" font-size="13">8 V</text>
                <path class="trait-doux" d="M44 68.8L66.2 69L88.4 69.7L110.6 70.8L132.8 72.4L155 74.4L177.2 76.9L199.4 79.8L221.6 83.1L243.9 86.9L266.1 91.2L288.3 95.9L310.5 101.1"/>
                <text class="texte" x="314.5" y="105.6" font-size="13">9 V</text>
                <path class="trait-doux" d="M44 34.1L66.2 34.3L88.4 35L110.6 36.1L132.8 37.7L155 39.7L177.2 42.2L199.4 45.1L221.6 48.4L243.9 52.2L266.1 56.5L288.3 61.2L310.5 66.4"/>
                <text class="texte" x="314.5" y="70.9" font-size="13">10 V</text>
                <path class="chaud" d="M44 286L52.9 285.1L61.8 282.5L70.6 278.1L79.5 271.9L88.4 264L97.3 254.3L106.2 242.8L115.1 229.6L123.9 214.6L132.8 197.8L141.7 179.3L150.6 159.1L159.5 137L168.4 113.2L177.2 87.7L186.1 60.3L195 31.2"/>
                <circle class="point" cx="171.9" cy="103.2" r="4"/>
                <circle class="point" cx="117.7" cy="225.6" r="4"/>
              </svg><figcaption>La courbe du réseau coupe la courbe 3 V à 0,83 m³/h. Le point nominal est un peu au-dessus de la courbe 8 V.</figcaption></figure>`,
            'Au débit nominal, il faut environ 8,2 V.'
          ]
        },
        {
          enonce: '<strong>Lis le débit le plus faible possible en fonctionnement, exprime-le en pourcentage du débit nominal, et conclus sur cette variante par rapport à une commande en tout ou rien.</strong>',
          documents: [6],
          points: 0.75,
          correction: [
            'La pompe tourne à partir de 3 V. La courbe du réseau coupe la courbe 3 V à environ 0,83 m³/h.',
            '$$\\begin{aligned} \\dfrac{0{,}83}{1{,}44} &= 0{,}58 = 58\\ \\% \\end{aligned}$$',
            'Vérification avec les vitesses. À 8,2 V, la pompe tourne à 1 400 + 5,2 × 200 = 2 440 tr/min.$$\\begin{aligned} q &= 1{,}44 \\times \\dfrac{1\\,400}{2\\,440} = 0{,}83\\ \\text{m³/h} \\end{aligned}$$',
            'Le débit varie de 58 % à 100 % sans à-coup : la température de soufflage est bien plus stable qu\'en tout ou rien.',
            'Si le besoin demande moins de 58 % du débit, la pompe s\'arrête puis redémarre. Un léger pompage reste donc possible à faible charge.'
          ]
        },
        {
          enonce: 'On applique la variante à trois circulateurs. Les trois vannes à trois voies sont supprimées. Chaque circulateur garde sa commande de marche et reçoit en plus une commande de vitesse.<br/><br/><strong>Détermine le nombre de modules de type A que l\'on peut retirer et le nombre de modules de type B à ajouter.</strong>',
          documents: [7],
          points: 0.5,
          correction: [
            'Sorties tout ou rien économisées : 3 vannes × 2 commandes = 6. Il en reste 19 − 6 = 13.',
            '$$\\begin{aligned} \\dfrac{19}{4} &= 4{,}75 \\Rightarrow 5\\ \\text{modules A avant} \\\\[8pt] \\dfrac{13}{4} &= 3{,}25 \\Rightarrow 4\\ \\text{modules A après} \\end{aligned}$$On peut retirer un module de type A.',
            'Sorties analogiques nécessaires : 3, une par circulateur. Deux sont déjà libres, il en manque une. Il faut ajouter un module de type B.'
          ]
        }
      ]
    },
    {
      titre: 'Ventilo-convecteurs',
      intro: 'Les bureaux ont des ventilo-convecteurs à deux tubes : la même batterie reçoit de l\'eau chaude ou de l\'eau froide selon la saison.',
      questions: [
        {
          enonce: '<strong>Explique le rôle du thermostat 6.</strong>',
          documents: [8],
          points: 0.5,
          correction: [
            'C\'est un thermostat de change-over. Il détecte si l\'eau qui arrive est chaude ou froide et informe le régulateur.',
            'Le régulateur choisit alors la consigne et inverse son sens d\'action. L\'hiver, il ouvre la vanne quand la pièce est trop froide. L\'été, il l\'ouvre quand la pièce est trop chaude. Sans cette information, il enverrait de l\'eau chaude dans une pièce déjà trop chaude, par exemple.'
          ]
        },
        {
          enonce: '<strong>Trace le graphe d\'ouverture de la vanne en hiver, puis en été. Calcule l\'ouverture à 17 °C en hiver et à 27,5 °C en été.</strong>',
          documents: [8],
          points: 1,
          correction: [
            'Hiver : la vanne est fermée à 20 °C et grande ouverte à 20 − 4 = 16 °C.',
            `<figure class="al-figure"><svg viewBox="0 0 360 210" role="img" aria-labelledby="gc19-vh-t gc19-vh-d">
                <title id="gc19-vh-t">Ouverture de la vanne en hiver</title>
                <desc id="gc19-vh-d">La vanne est ouverte à 100 % à 16 °C et fermée à 20 °C.</desc>
                <path class="axe" d="M44 20V166H352"/>
                <path class="axe" d="M44 166v4"/>
                <text class="texte-doux" x="44" y="184" font-size="13" text-anchor="middle">14</text>
                <path class="axe" d="M111.1 166v4"/>
                <text class="texte-doux" x="111.1" y="184" font-size="13" text-anchor="middle">16</text>
                <path class="axe" d="M178.2 166v4"/>
                <text class="texte-doux" x="178.2" y="184" font-size="13" text-anchor="middle">18</text>
                <path class="axe" d="M245.3 166v4"/>
                <text class="texte-doux" x="245.3" y="184" font-size="13" text-anchor="middle">20</text>
                <path class="axe" d="M312.4 166v4"/>
                <text class="texte-doux" x="312.4" y="184" font-size="13" text-anchor="middle">22</text>
                <path class="axe" d="M44 166h-4"/>
                <text class="texte-doux" x="37" y="170.5" font-size="13" text-anchor="end">0</text>
                <path class="axe" d="M44 104.2h-4"/>
                <text class="texte-doux" x="37" y="108.7" font-size="13" text-anchor="end">50</text>
                <path class="axe" d="M44 42.4h-4"/>
                <text class="texte-doux" x="37" y="46.9" font-size="13" text-anchor="end">100</text>
                <text class="texte-doux" x="4" y="14" font-size="13">Hiver : ouverture (%)</text>
                <text class="texte-doux" x="350" y="203" font-size="13" text-anchor="end">Température ambiante (°C)</text>
                <path class="pointille" d="M111.1 42.4V166"/>
                <path class="chaud" d="M44 42.4L111.1 42.4L245.3 166L346 166"/>
              </svg><figcaption>Hiver : la vanne s'ouvre quand la température baisse.</figcaption></figure>`,
            '$$\\begin{aligned} x &= \\dfrac{20 - 17}{4} \\times 100 = 75\\ \\% \\end{aligned}$$',
            'Été : la vanne est fermée à 26 °C et grande ouverte à 26 + 3 = 29 °C.',
            `<figure class="al-figure"><svg viewBox="0 0 360 210" role="img" aria-labelledby="gc19-ve-t gc19-ve-d">
                <title id="gc19-ve-t">Ouverture de la vanne en été</title>
                <desc id="gc19-ve-d">La vanne est fermée à 26 °C et ouverte à 100 % à 29 °C.</desc>
                <path class="axe" d="M44 20V166H352"/>
                <path class="axe" d="M77.6 166v4"/>
                <text class="texte-doux" x="77.6" y="184" font-size="13" text-anchor="middle">24</text>
                <path class="axe" d="M144.7 166v4"/>
                <text class="texte-doux" x="144.7" y="184" font-size="13" text-anchor="middle">26</text>
                <path class="axe" d="M245.3 166v4"/>
                <text class="texte-doux" x="245.3" y="184" font-size="13" text-anchor="middle">29</text>
                <path class="axe" d="M312.4 166v4"/>
                <text class="texte-doux" x="312.4" y="184" font-size="13" text-anchor="middle">31</text>
                <path class="axe" d="M44 166h-4"/>
                <text class="texte-doux" x="37" y="170.5" font-size="13" text-anchor="end">0</text>
                <path class="axe" d="M44 104.2h-4"/>
                <text class="texte-doux" x="37" y="108.7" font-size="13" text-anchor="end">50</text>
                <path class="axe" d="M44 42.4h-4"/>
                <text class="texte-doux" x="37" y="46.9" font-size="13" text-anchor="end">100</text>
                <text class="texte-doux" x="4" y="14" font-size="13">Été : ouverture (%)</text>
                <text class="texte-doux" x="350" y="203" font-size="13" text-anchor="end">Température ambiante (°C)</text>
                <path class="pointille" d="M245.3 42.4V166"/>
                <path class="froid" d="M44 166L144.7 166L245.3 42.4L346 42.4"/>
              </svg><figcaption>Été : la vanne s'ouvre quand la température monte.</figcaption></figure>`,
            '$$\\begin{aligned} x &= \\dfrac{27{,}5 - 26}{3} \\times 100 = 50\\ \\% \\end{aligned}$$',
            'Entre 20 °C et 26 °C, la vanne reste fermée quelle que soit la saison : on ne chauffe pas et on ne refroidit pas.'
          ]
        }
      ]
    }
  ]
});
