/* =========================================================
   Spark Learning – data/sujets/gc-sujet-2022.js
   Sujet d'entraînement de génie climatique : un complexe industriel
   ========================================================= */

window.SUJETS.push({
  id: 'gc-sujet-2022',
  subject: 'fed',
  title: 'Complexe industriel',
  resume: 'Groupes froids à condensation par eau, récupération de chaleur, automate, centrales de traitement d\'air et sécurité d\'un site industriel rénové.',
  source: 'D\'après le sujet de BTS FED, session 2022',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées.',
  presentation: 'Un site industriel du sud-ouest de la France comprend un siège, des hangars de production et un bâtiment de service. Son propriétaire rénove les installations.<br/><br/>Deux anciens groupes froids à condensation par air sont remplacés par deux groupes à condensation par eau, GF1 et GF2. La chaleur de leurs condenseurs est récupérée pour les batteries de deux centrales de traitement d\'air (CTA). Le surplus part à l\'extérieur par un aéroréfrigérant. Un automate pilote l\'ensemble.<br/><br/>Les cinq parties sont indépendantes.',
  documents: [
    {
      titre: 'Document 1. Les deux groupes froids et leurs pompes',
      html: '<table><tr><th></th><th>GF1</th><th>GF2</th></tr><tr><td>Puissance frigorifique</td><td>254 kW</td><td>127 kW</td></tr><tr><td>Puissance électrique absorbée</td><td>46 kW</td><td>23 kW</td></tr><tr><td>Débit aux condenseurs</td><td>55 m³/h</td><td>28 m³/h</td></tr><tr><td>Débit aux évaporateurs</td><td>43 m³/h</td><td>22 m³/h</td></tr></table><table><tr><th>Pompe</th><th>Circuit</th><th>Débit</th></tr><tr><td>PMP01</td><td>Eau glycolée des condenseurs</td><td>83 m³/h</td></tr><tr><td>PMP02</td><td>Eau chaude de récupération, vers les batteries des CTA, 40 / 35 °C</td><td>78 m³/h</td></tr><tr><td>PMP03</td><td>Eau glacée, circuit primaire</td><td>65 m³/h</td></tr><tr><td>PMP04</td><td>Eau glacée, circuit secondaire vers les CTA, 7 / 11 °C</td><td>81 m³/h</td></tr></table>'
    },
    {
      titre: 'Document 2. Le circuit d\'eau glycolée',
      html: `<svg viewBox="0 0 360 262" role="img" aria-labelledby="gcs22-1t gcs22-1d">
<title id="gcs22-1t">Circuit d'eau glycolée des condenseurs</title>
<desc id="gcs22-1d">L'eau glycolée sort des condenseurs à 47 °C, passe par une vanne trois voies puis par l'échangeur à plaques ou par le bipasse, traverse l'aéroréfrigérant et revient à 42 °C aux condenseurs grâce à la pompe PMP01.</desc>
<rect class="trait" x="10" y="104" width="96" height="48"/>
<text class="texte" x="58" y="125" font-size="13" text-anchor="middle">condenseurs</text>
<text class="texte" x="58" y="142" font-size="13" text-anchor="middle">GF1 et GF2</text>
<path class="chaud" d="M40 104V60H140M160 60H200M260 60H310V160M150 70V124H310"/>
<path class="trait" d="M150 60L140 54V66ZM150 60L160 54V66ZM150 60L144 70H156Z"/>
<circle class="point" cx="310" cy="124" r="4"/>
<rect class="trait" x="200" y="44" width="60" height="32"/>
<path class="trait-doux" d="M200 76L260 44"/>
<text class="texte" x="230" y="94" font-size="13" text-anchor="middle">échangeur à plaques</text>
<path class="froid" d="M215 14V44"/>
<path class="chaud" d="M245 44V14"/>
<path class="froid" d="M211 27L215 34L219 27"/>
<path class="chaud" d="M241 23L245 16L249 23"/>
<text class="texte" x="207" y="24" font-size="13" text-anchor="end">35 °C</text>
<text class="texte" x="253" y="24" font-size="13">40 °C, vers CTA</text>
<path class="chaud" d="M89 56L96 60L89 64"/>
<path class="chaud" d="M277 56L284 60L277 64"/>
<path class="chaud" d="M223 120L230 124L223 128"/>
<path class="chaud" d="M306 141L310 148L314 141"/>
<text class="texte" x="150" y="46" font-size="13" text-anchor="middle">V3V</text>
<text class="texte" x="66" y="52" font-size="13">47 °C</text>
<text class="texte" x="166" y="142" font-size="13">bipasse</text>
<rect class="trait" x="262" y="160" width="92" height="44"/>
<text class="texte" x="308" y="179" font-size="13" text-anchor="middle">aéro-</text>
<text class="texte" x="308" y="195" font-size="13" text-anchor="middle">réfrigérant</text>
<path class="froid" d="M310 204V236H190M170 236H40V152"/>
<circle class="trait" cx="180" cy="236" r="10"/><path class="trait" d="M185 227.3L170 236L185 244.7"/>
<path class="froid" d="M97 232L90 236L97 240"/>
<text class="texte" x="180" y="220" font-size="13" text-anchor="middle">PMP01</text>
<text class="texte" x="100" y="228" font-size="13" text-anchor="middle">42 °C</text>
</svg><p>L'eau glycolée contient 30 % de glycol. L'aéroréfrigérant est dimensionné pour évacuer toute la chaleur des condenseurs quand l'air extérieur est à 35 °C. La vanne trois voies (V3V) règle la part du débit envoyée dans l'échangeur à plaques.</p>`
    },
    {
      titre: 'Document 3. La bouteille de découplage de l\'eau glacée',
      html: `<svg viewBox="0 0 360 232" role="img" aria-labelledby="gcs22-2t gcs22-2d">
<title id="gcs22-2t">Bouteille de découplage de l'eau glacée</title>
<desc id="gcs22-2d">À gauche, le circuit primaire des groupes froids : départ en bas, retour en haut. À droite, le circuit secondaire des centrales de traitement d'air : départ en bas, retour en haut.</desc>
<rect class="trait" x="150" y="36" width="60" height="166"/>
<text class="texte" x="180" y="24" font-size="13" text-anchor="middle">2 000 L</text>
<text class="texte-doux" x="180" y="58" font-size="13" text-anchor="middle">haut</text>
<text class="texte-doux" x="180" y="192" font-size="13" text-anchor="middle">bas</text>
<path class="chaud" d="M150 70H14M346 70H210"/>
<path class="froid" d="M14 170H70M90 170H150M210 170H270M290 170H346"/>
<circle class="trait" cx="80" cy="170" r="10"/><path class="trait" d="M75 161.3L90 170L75 178.7"/>
<circle class="trait" cx="280" cy="170" r="10"/><path class="trait" d="M275 161.3L290 170L275 178.7"/>
<path class="chaud" d="M67 66L60 70L67 74"/>
<path class="chaud" d="M277 66L270 70L277 74"/>
<path class="froid" d="M123 166L130 170L123 174"/>
<path class="froid" d="M327 166L334 170L327 174"/>
<circle class="point" cx="116" cy="170" r="4"/>
<circle class="point" cx="238" cy="170" r="4"/>
<text class="texte" x="116" y="158" font-size="13" text-anchor="middle">A</text>
<text class="texte" x="238" y="158" font-size="13" text-anchor="middle">B</text>
<text class="texte" x="80" y="152" font-size="13" text-anchor="middle">PMP03</text>
<text class="texte" x="280" y="152" font-size="13" text-anchor="middle">PMP04</text>
<text class="texte" x="14" y="60" font-size="13">retour</text>
<text class="texte" x="346" y="60" font-size="13" text-anchor="end">11 °C</text>
<text class="texte" x="14" y="196" font-size="13">6 °C, 65 m³/h</text>
<text class="texte" x="346" y="196" font-size="13" text-anchor="end">81 m³/h</text>
<text class="texte" x="14" y="20" font-size="13">groupes froids</text>
<text class="texte" x="346" y="20" font-size="13" text-anchor="end">CTA</text>
</svg><p>Pour l'eau : 1,163 kWh par m³ et par kelvin.</p>`
    },
    {
      titre: 'Document 4. Certificats d\'économies d\'énergie (CEE)',
      html: '<p>Un fournisseur d\'énergie finance les travaux qui économisent l\'énergie. L\'aide se compte en kWh cumac : ce sont les kWh économisés sur toute la durée de vie du matériel, avec une actualisation. Pour cette récupération de chaleur sur groupe froid :</p>$$\\text{CEE} = F \\times Z \\times P$$<p>$F$ est le forfait selon l\'activité, $Z$ le coefficient de zone climatique et $P$ la puissance électrique retenue, en kW. Le dossier retient ici trois compresseurs de 70 kW.</p><table><tr><th>Activité</th><th>Forfait F (kWh cumac/kW)</th></tr><tr><td>Hôtel</td><td>20 000</td></tr><tr><td>Commerce</td><td>22 000</td></tr><tr><td>Entrepôt frigorifique</td><td>40 000</td></tr><tr><td>Hangar industriel</td><td>10 000</td></tr></table><table><tr><th>Zone, usage chauffage</th><th>Coefficient Z</th></tr><tr><td>H1</td><td>0,6</td></tr><tr><td>H2, celle du site</td><td>0,5</td></tr><tr><td>H3</td><td>0,4</td></tr></table><p>Prix de vente retenu : 0,50 centime d\'euro par kWh cumac.</p>'
    },
    {
      titre: 'Document 5. Organes relevés en chaufferie',
      html: '<table><tr><th>Repère</th><th>Organe</th></tr><tr><td>1</td><td>Soupape de sûreté</td></tr><tr><td>2</td><td>Vanne à boisseau sphérique</td></tr><tr><td>3</td><td>Vanne trois voies motorisée</td></tr><tr><td>4</td><td>Pressostat de manque d\'eau</td></tr></table>'
    },
    {
      titre: 'Document 6. Points raccordés à l\'automate',
      html: '<table><tr><th>Repère</th><th>Point</th></tr><tr><td>a</td><td>Température départ condenseurs</td></tr><tr><td>b</td><td>Température retour condenseurs</td></tr><tr><td>c</td><td>Température départ batteries de récupération</td></tr><tr><td>d</td><td>Température retour batteries de récupération</td></tr><tr><td>e</td><td>Température départ aéroréfrigérant</td></tr><tr><td>f</td><td>Défaut manque d\'eau, circuit primaire</td></tr><tr><td>g</td><td>Défaut manque d\'eau, circuit secondaire</td></tr><tr><td>h</td><td>Synthèse des défauts des groupes froids</td></tr><tr><td>i</td><td>Défaut pompe 1 de PMP01</td></tr><tr><td>j</td><td>Défaut pompe 2 de PMP01</td></tr><tr><td>k</td><td>Position de la V3V, de 0 à 100 %</td></tr><tr><td>l</td><td>Vitesse de l\'aéroréfrigérant</td></tr><tr><td>m</td><td>Vitesse des pompes 1 et 2 de PMP01 (deux points)</td></tr><tr><td>n</td><td>Vitesse des pompes 1 et 2 de PMP02 (deux points)</td></tr></table>'
    },
    {
      titre: 'Document 7. Pressostat et servomoteur',
      html: '<p><strong>Pressostat de manque d\'eau.</strong> Son contact inverseur a trois bornes. Le contact 1-3 se ferme quand la pression dépasse le seuil réglé. Le contact 1-5 se ferme quand la pression descend sous ce seuil. Le contact choisi alimente un relais KA1, dont un contact fermé informe l\'automate que la pression est correcte.</p><p><strong>Servomoteur de la V3V.</strong> Il est alimenté en 24 V alternatif entre ses bornes G et G0. Il reçoit un signal de commande de 0 à 10 V entre ses bornes Y et G0. L\'ouverture est proportionnelle au signal.</p>'
    },
    {
      titre: 'Document 8. La centrale CTA1',
      html: `<svg viewBox="0 0 360 200" role="img" aria-labelledby="gcs22-3t gcs22-3d">
<title id="gcs22-3t">Composants de la centrale CTA1</title>
<desc id="gcs22-3d">Dans le sens de l'air : caisson de mélange, filtres, ventilateur, batterie froide, batterie de récupération, batterie chaude, humidificateur à vapeur.</desc>
<rect class="trait" x="24" y="60" width="312" height="60"/>
<path class="trait" d="M74 60V120M120 60V120M166 60V120M208 60V120M250 60V120M292 60V120"/>
<path class="trait" d="M2 90H24M49 32V60M336 90H358"/>
<path class="trait" d="M15 86L22 90L15 94"/>
<path class="trait" d="M45 49L49 56L53 49"/>
<path class="trait" d="M349 86L356 90L349 94"/>
<path class="trait-doux" d="M88 60V120M106 60V120"/>
<circle class="trait" cx="143" cy="90" r="14"/>
<path class="trait" d="M136 78L157 90L136 102"/>
<path class="froid" d="M166 120L208 60"/>
<path class="chaud" d="M208 120L250 60M250 120L292 60"/>
<path class="trait" d="M314 60V104M308 74H320M308 90H320"/>
<text class="texte" x="49" y="140" font-size="13" text-anchor="middle">1</text>
<text class="texte" x="97" y="140" font-size="13" text-anchor="middle">2</text>
<text class="texte" x="143" y="140" font-size="13" text-anchor="middle">3</text>
<text class="texte" x="187" y="140" font-size="13" text-anchor="middle">4</text>
<text class="texte" x="229" y="140" font-size="13" text-anchor="middle">5</text>
<text class="texte" x="271" y="140" font-size="13" text-anchor="middle">6</text>
<text class="texte" x="314" y="140" font-size="13" text-anchor="middle">7</text>
<text class="texte" x="62" y="38" font-size="13">air repris</text>
<text class="texte" x="4" y="158" font-size="13">air neuf</text>
<path class="trait-doux" d="M10 146V98"/>
<text class="texte" x="356" y="38" font-size="13" text-anchor="end">air soufflé</text>
<path class="trait-doux" d="M346 44V82"/>
<text class="texte-doux" x="180" y="186" font-size="13" text-anchor="middle">sens de l'air : de gauche à droite</text>
</svg><ul><li>1 : caisson de mélange ; 2 : filtres ; 3 : ventilateur.</li><li>4 : batterie froide BF, eau glacée 7 / 11 °C.</li><li>5 : batterie de récupération BR, eau 40 / 35 °C.</li><li>6 : batterie chaude BC, eau de chaudière 90 / 70 °C.</li><li>7 : humidificateur à vapeur.</li></ul>`
    },
    {
      titre: 'Document 9. Les deux hangars et l\'air neuf',
      html: '<table><tr><th></th><th>CTA1, hangar de fabrication</th><th>CTA2, hangar de logistique</th></tr><tr><td>Débit soufflé</td><td>16 000 m³/h</td><td>900 m³/h</td></tr><tr><td>Débit repris</td><td>13 750 m³/h</td><td>0, tout air neuf</td></tr><tr><td>Occupants</td><td>50</td><td>20</td></tr><tr><td>Batteries</td><td>BF, BR, BC</td><td>BF, BR, BC</td></tr></table><table><tr><th>Local</th><th>Air neuf minimal par occupant</th></tr><tr><td>Bureaux</td><td>25 m³/h</td></tr><tr><td>Salles de réunion, restauration</td><td>30 m³/h</td></tr><tr><td>Ateliers, travail physique léger</td><td>45 m³/h</td></tr></table>'
    },
    {
      titre: 'Document 10. Quatre fonctionnements observés',
      html: '<table><tr><th>Cas</th><th>Traitements successifs de l\'air</th></tr><tr><td>1</td><td>mélange, BF, BR, vapeur</td></tr><tr><td>2</td><td>mélange, BF, BR, BC, vapeur</td></tr><tr><td>3</td><td>BF, BR, vapeur</td></tr><tr><td>4</td><td>BR, BC, vapeur</td></tr></table><p>Chaque cas correspond à une CTA et à une saison, été ou hiver.</p>'
    },
    {
      titre: 'Document 11. Régulation de CTA1',
      html: '<p>L\'automate mesure la température et l\'humidité relative de l\'air repris.</p><ul><li>BC et BF : vannes progressives, de 0 à 100 %.</li><li>BR : vanne tout ou rien, avec un différentiel. En chauffage, elle a la priorité sur BC.</li><li>Entre le chauffage et le refroidissement, une zone neutre laisse toutes les batteries fermées.</li><li>BF reçoit deux signaux d\'ouverture, un pour la température et un pour l\'humidité. L\'automate retient le plus grand des deux.</li></ul>'
    },
    {
      titre: 'Document 12. Les clapets coupe-feu',
      html: '<p>Un centralisateur de mise en sécurité incendie est relié à chaque clapet par deux lignes : une ligne de télécommande (LT) et une ligne de contrôle (LC). Il n\'existe pas de ligne de réarmement. Chaque clapet reçoit son ordre de fermeture en 24 V et possède aussi un déclencheur thermique à 70 °C.</p>'
    },
    {
      titre: 'Document 13. Extrait du tableau divisionnaire',
      html: '<table><tr><th>Protection</th><th>Calibre</th><th>Différentiel</th><th>Circuits en aval</th></tr><tr><td>Q1</td><td>4 × 20 A</td><td>300 mA</td><td>Q1-1, Q1-2, Q1-3</td></tr><tr><td>Q1-1 à Q1-3</td><td>10 A</td><td>aucun</td><td>éclairage : sanitaires, cafétéria, salles de réunion</td></tr><tr><td>Q4</td><td>4 × 32 A</td><td>30 mA</td><td>Q4-1, Q4-2, Q4-3, Q4-4</td></tr><tr><td>Q4-1</td><td>16 A</td><td>aucun</td><td>prise PC3, salle 1 (câble WF033)</td></tr><tr><td>Q4-2</td><td>16 A</td><td>aucun</td><td>prise PC2, salle 1 (câble WF034)</td></tr><tr><td>Q4-3</td><td>16 A</td><td>aucun</td><td>prise PC1, salle 1 (câble WF035)</td></tr><tr><td>Q4-4</td><td>16 A</td><td>aucun</td><td>prise PC3, salle 2 (câble WF036)</td></tr></table><p>Q1 et Q4 sont des disjoncteurs différentiels. Les autres sont des disjoncteurs simples. La sélectivité est supposée totale.</p>'
    }
  ],
  parties: [
    {
      titre: 'La production de froid et la récupération',
      intro: 'Tu suis la chaleur, depuis l\'eau glacée jusqu\'à l\'air extérieur.',
      questions: [
        {
          enonce: 'Donne le rôle des évaporateurs des groupes froids, de l\'échangeur à plaques et de l\'aéroréfrigérant. Pour chacun, nomme le fluide qui cède la chaleur et celui qui la reçoit.',
          documents: [0, 1],
          points: 1,
          correction: [
            '<table><tr><th>Échangeur</th><th>Cède la chaleur</th><th>Reçoit la chaleur</th><th>Rôle</th></tr><tr><td>Évaporateur</td><td>eau glacée</td><td>fluide frigorigène</td><td>refroidir l\'eau des CTA</td></tr><tr><td>Échangeur à plaques</td><td>eau glycolée</td><td>eau de récupération</td><td>récupérer la chaleur des condenseurs, sans mélanger les deux eaux</td></tr><tr><td>Aéroréfrigérant</td><td>eau glycolée</td><td>air extérieur</td><td>évacuer la chaleur non récupérée</td></tr></table>'
          ]
        },
        {
          enonce: 'Que devient l\'eau glycolée quand les CTA n\'ont pas besoin de chaleur ? Quel organe agit ?',
          documents: [1],
          points: 0.5,
          correction: [
            'La vanne trois voies envoie tout le débit dans le bipasse. L\'eau glycolée évite l\'échangeur à plaques et arrive à 47 °C sur l\'aéroréfrigérant, qui évacue toute la chaleur à l\'extérieur.'
          ]
        },
        {
          enonce: 'Calcule la puissance totale rejetée par les condenseurs. Les CTA récupèrent 300 kW : quelle puissance l\'aéroréfrigérant doit-il encore évacuer ?',
          documents: [0, 1],
          points: 1,
          correction: [
            'Le condenseur rejette la chaleur prise à l\'évaporateur, plus la puissance électrique absorbée.',
            'Puissance frigorifique des deux groupes :',
            '$$\\begin{aligned} P_f = 254 + 127 \\\\[6pt] P_f = 381\\ \\text{kW} \\end{aligned}$$',
            'Puissance électrique des deux groupes :',
            '$$\\begin{aligned} P_e = 46 + 23 \\\\[6pt] P_e = 69\\ \\text{kW} \\end{aligned}$$',
            'Puissance aux condenseurs :',
            '$$\\begin{aligned} P_c = 381 + 69 \\\\[6pt] P_c = 450\\ \\text{kW} \\end{aligned}$$',
            'Puissance restant à évacuer :',
            '$$\\begin{aligned} P = 450 - 300 \\\\[6pt] P = 150\\ \\text{kW} \\end{aligned}$$',
            'L\'aéroréfrigérant ne rejette plus que 150 kW, soit un tiers de la chaleur produite.'
          ]
        },
        {
          enonce: 'L\'aéroréfrigérant peut-il refroidir l\'eau glycolée à 42 °C avec un air à 35 °C ? Que devient sa puissance si l\'air se réchauffe ? Si des feuilles couvrent la batterie ?',
          documents: [1],
          points: 0.75,
          correction: [
            'Oui : 42 °C est au-dessus de 35 °C. La chaleur passe toujours du plus chaud au plus froid, donc de l\'eau vers l\'air.',
            'Si l\'air se réchauffe, l\'écart de température avec l\'eau diminue : la puissance évacuée baisse.',
            'Si des feuilles couvrent la batterie, le débit d\'air et la surface d\'échange diminuent : la puissance baisse aussi. Il faut nettoyer la batterie.'
          ]
        },
        {
          enonce: 'Calcule les kWh cumac obtenus pour cette récupération, puis l\'aide financière en euros.',
          documents: [3],
          points: 0.75,
          correction: [
            'Le site est un hangar industriel en zone H2 : $F = 10\\,000$ et $Z = 0{,}5$.',
            '$$\\begin{aligned} P = 3 \\times 70 \\\\[6pt] P = 210\\ \\text{kW} \\end{aligned}$$',
            '$$\\begin{aligned} \\text{CEE} = 10\\,000 \\times 0{,}5 \\times 210 \\\\[6pt] \\text{CEE} = 1\\,050\\,000\\ \\text{kWh cumac} \\end{aligned}$$',
            'Un kWh cumac se vend 0,50 centime, soit 0,005 euro.',
            '$$\\begin{aligned} A = 1\\,050\\,000 \\times 0{,}005 \\\\[6pt] A = 5\\,250\\ \\text{euros} \\end{aligned}$$',
            'L\'aide est de 5 250 €.'
          ]
        }
      ]
    },
    {
      titre: 'Le découplage des circuits',
      intro: 'Tu étudies la bouteille d\'eau glacée, puis l\'échangeur à plaques.',
      questions: [
        {
          enonce: 'Vérifie que le débit de PMP04 est cohérent avec la puissance frigorifique des deux groupes, 381 kW.',
          documents: [0, 2],
          points: 0.5,
          correction: [
            'Le circuit secondaire travaille entre 7 et 11 °C, soit un écart de 4 K.',
            '$$\\begin{aligned} P = 1{,}163 \\times 81 \\times 4 \\\\[6pt] P = 377\\ \\text{kW} \\end{aligned}$$',
            'On trouve 377 kW, à 1 % près la puissance des groupes. Le débit est cohérent.'
          ]
        },
        {
          enonce: 'Compare les débits au point A et au point B. Dans quel sens l\'eau circule-t-elle dans la bouteille, et avec quel débit ?',
          documents: [2],
          points: 0.75,
          correction: [
            'Au point A, la pompe PMP03 fait passer 65 m³/h. Au point B, la pompe PMP04 en fait passer 81 m³/h.',
            '$$\\begin{aligned} 81 - 65 = 16\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
            'Le secondaire demande plus que le primaire n\'apporte. Les 16 m³/h manquants viennent du retour des CTA et traversent la bouteille <strong>du haut vers le bas</strong>.'
          ]
        },
        {
          enonce: 'Calcule la température au point B.',
          documents: [2],
          points: 0.5,
          correction: [
            'Au point B se mélangent 65 m³/h à 6 °C et 16 m³/h à 11 °C.',
            '$$\\begin{aligned} \\theta_B = \\dfrac{65 \\times 6 + 16 \\times 11}{81} \\\\[6pt] \\theta_B = \\dfrac{566}{81} \\\\[6pt] \\theta_B = 7{,}0\\ \\text{°C} \\end{aligned}$$',
            'On retrouve le départ à 7 °C prévu pour les CTA.'
          ]
        },
        {
          enonce: 'Des vannes se ferment et PMP04 ne débite plus que 50 m³/h. Le retour des CTA reste à 11 °C. Donne la température au point B, le sens de circulation dans la bouteille et la température de retour vers les groupes froids.',
          documents: [2],
          points: 1,
          correction: [
            'Le primaire apporte maintenant plus que le secondaire ne demande.',
            '$$\\begin{aligned} 65 - 50 = 15\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
            'Ces 15 m³/h à 6 °C traversent la bouteille <strong>du bas vers le haut</strong> et rejoignent le retour.',
            'Le secondaire ne reçoit que de l\'eau du primaire : $\\theta_B = 6\\ \\text{°C}$.',
            'Retour vers les groupes :',
            '$$\\begin{aligned} \\theta_r = \\dfrac{50 \\times 11 + 15 \\times 6}{65} \\\\[6pt] \\theta_r = \\dfrac{640}{65} \\\\[6pt] \\theta_r = 9{,}8\\ \\text{°C} \\end{aligned}$$',
            'Le retour descend à 9,8 °C : les groupes sont moins chargés.'
          ]
        },
        {
          enonce: 'Le débit d\'eau glycolée dans l\'échangeur à plaques passe de 83 à 60 m³/h. Que deviennent le débit et la température de l\'eau de récupération à la sortie ? Quelle différence avec la bouteille ?',
          documents: [0, 1],
          points: 0.75,
          correction: [
            'Le débit de l\'eau de récupération ne change pas : il est imposé par sa pompe PMP02, à 78 m³/h. Les deux eaux ne se mélangent pas.',
            'Avec moins d\'eau glycolée, l\'échangeur transmet moins de puissance. L\'eau de récupération sort donc à moins de 40 °C.',
            'Dans la bouteille, les deux circuits partagent la même eau : ils se mélangent. Dans l\'échangeur, seule la chaleur passe.'
          ]
        },
        {
          enonce: 'Pour chaque organe du document 5, indique s\'il sert à la sécurité, à l\'isolement ou à la régulation.',
          documents: [4],
          points: 0.5,
          correction: [
            '<table><tr><th>Organe</th><th>Fonction</th></tr><tr><td>Soupape de sûreté</td><td>sécurité : elle évacue l\'eau si la pression est trop forte</td></tr><tr><td>Vanne à boisseau sphérique</td><td>isolement : ouverte ou fermée, pour une intervention</td></tr><tr><td>Vanne trois voies motorisée</td><td>régulation : elle dose les débits</td></tr><tr><td>Pressostat de manque d\'eau</td><td>sécurité : il arrête l\'installation si la pression est trop faible</td></tr></table>'
          ]
        }
      ]
    },
    {
      titre: 'L\'automate et les mesures',
      intro: 'L\'automate surveille et commande la production de froid.',
      questions: [
        {
          enonce: 'Classe les points du document 6 par type d\'entrée ou de sortie. Combien de voies de chaque type faut-il ?',
          documents: [5],
          points: 1.25,
          correction: [
            'Une mesure ou un état entre dans l\'automate, une commande en sort. Une valeur continue est analogique, un état à deux valeurs est tout ou rien.',
            '<table><tr><th>Type</th><th>Repères</th><th>Voies</th></tr><tr><td>Entrée analogique</td><td>a, b, c, d, e</td><td>5</td></tr><tr><td>Entrée tout ou rien</td><td>f, g, h, i, j</td><td>5</td></tr><tr><td>Sortie analogique</td><td>k, l, m, n</td><td>6</td></tr><tr><td>Sortie tout ou rien</td><td>aucun</td><td>0</td></tr></table>',
            'Les repères m et n comptent chacun deux voies : $1 + 1 + 2 + 2 = 6$.'
          ]
        },
        {
          enonce: 'On veut compter l\'énergie fournie aux batteries de récupération. De quels éléments se compose un compteur d\'énergie thermique ? Où place-t-on les sondes ?',
          documents: [0, 1],
          points: 0.75,
          correction: [
            'Un compteur d\'énergie thermique comprend un débitmètre, deux sondes de température et un calculateur.',
            'Sur le circuit d\'eau de récupération, on place une sonde sur le départ à 40 °C, l\'autre sur le retour à 35 °C, et le débitmètre sur l\'un des deux tuyaux.',
            'Le calculateur multiplie le débit par l\'écart de température, puis additionne dans le temps pour obtenir des kWh.'
          ]
        },
        {
          enonce: 'Quel contact du pressostat, 1-3 ou 1-5, faut-il câbler vers le relais KA1 ? Que se passe-t-il si un fil se coupe ? Quel est l\'intérêt de ce choix ?',
          documents: [6],
          points: 1,
          correction: [
            'KA1 doit être alimenté quand la pression est correcte, donc au-dessus du seuil. C\'est le contact <strong>1-3</strong> qui est alors fermé.',
            'Si la pression chute, le contact 1-3 s\'ouvre, KA1 retombe et l\'automate voit le défaut.',
            'Si un fil se coupe, KA1 retombe aussi : l\'automate signale un défaut et arrête l\'installation. C\'est la <strong>sécurité positive</strong> : une panne du câblage met l\'installation à l\'arrêt au lieu de cacher le danger.'
          ]
        },
        {
          enonce: 'Entre quelles bornes mesure-t-on l\'alimentation du servomoteur ? Son signal de commande ? Quelle tension de commande correspond à une ouverture de 40 % ?',
          documents: [6],
          points: 0.5,
          correction: [
            'L\'alimentation se mesure entre G et G0 : 24 V alternatif.',
            'Le signal de commande se mesure entre Y et G0.',
            '$$\\begin{aligned} U = 0{,}40 \\times 10 \\\\[6pt] U = 4\\ \\text{V} \\end{aligned}$$',
            'Pour ouvrir la vanne à 40 %, l\'automate envoie 4 V.'
          ]
        },
        {
          enonce: 'Les automates sont reliés à un superviseur par le réseau informatique du site. Cite deux services que cette supervision rend à l\'exploitant.',
          documents: [],
          points: 0.5,
          correction: [
            'Exemples attendus, deux suffisent :',
            '<ul><li>voir l\'état des équipements et les mesures à distance ;</li><li>recevoir les alarmes dès qu\'un défaut apparaît ;</li><li>modifier une consigne ou un horaire sans se déplacer ;</li><li>enregistrer les consommations et repérer une dérive.</li></ul>'
          ]
        }
      ]
    },
    {
      titre: 'Les centrales de traitement d\'air',
      intro: 'CTA1 recycle une partie de l\'air. CTA2 travaille en tout air neuf.',
      questions: [
        {
          enonce: 'Calcule le débit d\'air neuf de CTA1 et sa part dans le débit soufflé. Les deux hangars respectent-ils l\'air neuf minimal ? Les occupants y font un travail physique léger.',
          documents: [8],
          points: 0.75,
          correction: [
            'Air neuf de CTA1 :',
            '$$\\begin{aligned} q = 16\\,000 - 13\\,750 \\\\[6pt] q = 2\\,250\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
            '$$\\begin{aligned} \\dfrac{2\\,250}{16\\,000} = 0{,}14 \\end{aligned}$$',
            'L\'air neuf représente 14 % de l\'air soufflé.',
            'Minimum à 45 m³/h par occupant :',
            '$$\\begin{aligned} 50 \\times 45 = 2\\,250\\ \\text{m}^3\\text{/h} \\\\[6pt] 20 \\times 45 = 900\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
            'Les deux hangars atteignent exactement le minimum : la règle est respectée, sans marge.'
          ]
        },
        {
          enonce: 'Associe chaque cas du document 10 à une CTA et à une saison. Justifie.',
          documents: [7, 8, 9],
          points: 0.75,
          correction: [
            'Le mélange n\'existe que dans CTA1, car CTA2 est en tout air neuf. La batterie chaude BC ne sert qu\'en hiver.',
            '<table><tr><th>Cas</th><th>CTA</th><th>Saison</th></tr><tr><td>1</td><td>CTA1</td><td>été</td></tr><tr><td>2</td><td>CTA1</td><td>hiver</td></tr><tr><td>3</td><td>CTA2</td><td>été</td></tr><tr><td>4</td><td>CTA2</td><td>hiver</td></tr></table>'
          ]
        },
        {
          enonce: 'Quel effet a la batterie froide sur la température et l\'humidité absolue de l\'air quand sa surface est sous la température de rosée ? Et l\'humidificateur à vapeur ?',
          documents: [7],
          points: 0.5,
          correction: [
            'Sur la batterie froide, l\'air se refroidit et une partie de sa vapeur se condense : la température et l\'humidité absolue baissent.',
            'La vapeur augmente l\'humidité absolue et change très peu la température : l\'évolution est presque isotherme.'
          ]
        },
        {
          enonce: 'L\'air repris est à la bonne température, mais trop humide. La batterie froide s\'ouvre-t-elle ? Quelle batterie corrige ensuite la température, et pourquoi est-ce économique ?',
          documents: [7, 10],
          points: 0.75,
          correction: [
            'Oui. Le signal de température vaut 0 %, mais le signal d\'humidité est plus grand : l\'automate retient le plus grand, et BF s\'ouvre pour assécher l\'air.',
            'L\'air sort trop froid. La batterie de récupération BR, placée après BF, le réchauffe.',
            'Cette chaleur vient des condenseurs : sans récupération, elle serait rejetée à l\'extérieur. Elle ne demande pas de combustible.'
          ]
        },
        {
          enonce: 'Trace l\'ouverture de BC, de BR et de BF en fonction de la température de l\'air repris. Fais apparaître la zone neutre et le différentiel de BR.',
          documents: [10],
          points: 0.75,
          correction: [
            `<svg viewBox="0 0 360 226" role="img" aria-labelledby="gcs22-4t gcs22-4d">
<title id="gcs22-4t">Commande des batteries selon la température de l'air repris</title>
<desc id="gcs22-4d">Quand la température monte, la batterie chaude se ferme de 100 à 0 %, puis la batterie de récupération s'arrête, puis vient une zone neutre, puis la batterie froide s'ouvre de 0 à 100 %.</desc>
<path class="axe" d="M40 26V180H352"/>
<text class="texte-doux" x="34" y="54.5" font-size="13" text-anchor="end">100</text>
<text class="texte-doux" x="34" y="184" font-size="13" text-anchor="end">0</text>
<path class="pointille" d="M40 50H340"/>
<path class="chaud" d="M40 50H56L126 180"/>
<path class="trait" d="M40 78H176V180M150 78V180"/>
<path class="trait" d="M172 125L176 132L180 125"/>
<path class="trait" d="M146 131L150 124L154 131"/>
<path class="froid" d="M232 180L302 50H340"/>
<text class="texte-doux" x="48" y="18" font-size="13">ouverture (%)</text>
<text class="texte" x="74" y="68" font-size="13">BC</text>
<text class="texte" x="196" y="76" font-size="13">BR</text>
<path class="trait-doux" d="M194 72L178 78"/>
<text class="texte" x="302" y="118" font-size="13" text-anchor="middle">BF</text>
<text class="texte" x="204" y="206" font-size="13" text-anchor="middle">zone neutre</text>
<path class="trait-doux" d="M176 184V190H232V184"/>
<text class="texte-doux" x="352" y="220" font-size="13" text-anchor="end">θ air repris</text>
</svg>`,
            'De la droite vers la gauche, l\'air repris se refroidit. BF se ferme progressivement, puis vient la zone neutre. BR s\'ouvre ensuite, en tout ou rien : elle est prioritaire. Son trait est dessiné un peu sous 100 % pour rester lisible. BC ne s\'ouvre que si la récupération ne suffit pas.',
            'Les deux traits verticaux de BR sont séparés par son différentiel : la vanne ne bat pas autour d\'un seul seuil.'
          ]
        },
        {
          enonce: 'En hiver, la V3V du circuit glycolé envoie 100 % du débit dans l\'échangeur et toute la chaleur est récupérée. En été, elle en envoie 40 %. Indique dans chaque cas si l\'aéroréfrigérant et la batterie chaude BC de CTA1 fonctionnent. Il fait froid en hiver et la récupération ne suffit pas aux CTA.',
          documents: [1, 7],
          points: 0.5,
          correction: [
            '<table><tr><th>Équipement</th><th>Hiver, V3V à 100 %</th><th>Été, V3V à 40 %</th></tr><tr><td>Aéroréfrigérant</td><td>arrêt</td><td>marche</td></tr><tr><td>Batterie chaude BC</td><td>marche</td><td>arrêt</td></tr></table>',
            'En hiver, toute la chaleur des condenseurs part vers les CTA : il ne reste rien à évacuer, et BC apporte le complément.',
            'En été, le besoin de réchauffage est faible : la récupération suffit et le surplus part à l\'extérieur.'
          ]
        }
      ]
    },
    {
      titre: 'La sécurité du bâtiment de service',
      intro: 'Tu étudies les clapets coupe-feu, puis la protection des prises.',
      questions: [
        {
          enonce: 'À quoi sert un clapet coupe-feu placé sur une gaine de ventilation ? Quelle est sa position en temps normal ? En cas d\'incendie ?',
          documents: [11],
          points: 0.75,
          correction: [
            'Il rétablit la résistance au feu de la paroi que la gaine traverse. Il empêche le feu et les fumées de passer par la gaine.',
            'En temps normal, il est ouvert et l\'air circule. En cas d\'incendie, il est fermé.'
          ]
        },
        {
          enonce: 'Quelle information circule sur la ligne de télécommande ? Sur la ligne de contrôle ? Précise le sens de chacune.',
          documents: [11],
          points: 0.75,
          correction: [
            'Ligne de télécommande (LT), du centralisateur vers le clapet : l\'ordre de fermeture.',
            'Ligne de contrôle (LC), du clapet vers le centralisateur : la position du clapet, lue par ses contacts de fin de course. Le centralisateur vérifie ainsi que le clapet est bien fermé.'
          ]
        },
        {
          enonce: 'La ligne de télécommande est détruite par le feu. Le clapet peut-il encore se fermer ? Après une fausse alerte, peut-on le rouvrir depuis le centralisateur ?',
          documents: [11],
          points: 0.75,
          correction: [
            'Oui. Quand l\'air de la gaine atteint 70 °C, le déclencheur thermique ferme le clapet sans aucun ordre électrique.',
            'Non, il n\'existe pas de ligne de réarmement. Un technicien doit réarmer chaque clapet sur place.'
          ]
        },
        {
          enonce: 'Trop d\'appareils sont branchés sur la prise PC2 de la salle 1. Quel disjoncteur s\'ouvre ? Quels circuits restent alimentés ?',
          documents: [12],
          points: 0.75,
          correction: [
            'La prise PC2 de la salle 1 est sur le câble WF034, protégé par Q4-2, de calibre 16 A.',
            'La surcharge dépasse 16 A sans atteindre 32 A : Q4-2 s\'ouvre seul. Les autres prises et l\'éclairage restent alimentés.'
          ]
        },
        {
          enonce: 'Un appareil branché sur la même prise présente maintenant un défaut d\'isolement : 100 mA partent à la terre. Quel disjoncteur s\'ouvre ? Quels circuits sont coupés ?',
          documents: [12],
          points: 0.75,
          correction: [
            'Q4-2 n\'a pas de différentiel, et 100 mA est bien trop faible pour une surcharge : il ne voit rien.',
            'Q4 a un différentiel de 30 mA : 100 mA le fait déclencher.',
            'Les quatre circuits de prises, Q4-1 à Q4-4, sont coupés. L\'éclairage reste alimenté par Q1.'
          ]
        },
        {
          enonce: 'Pourquoi le différentiel des prises est-il de 30 mA, alors que celui de l\'éclairage est de 300 mA ?',
          documents: [12],
          points: 0.25,
          correction: [
            'On branche et on débranche des appareils sur les prises : une personne peut toucher un fil abîmé. Un différentiel de 30 mA, dit à haute sensibilité, coupe avant un courant dangereux pour elle.'
          ]
        }
      ]
    }
  ]
});
