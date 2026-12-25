/* =========================================================
   Spark Learning – data/sujets/gc-sujet-2025.js
   Sujet d'entraînement de génie climatique : Centre aquatique
   ========================================================= */

window.SUJETS.push({
  id: 'gc-sujet-2025',
  subject: 'fed',
  title: 'Centre aquatique sur nappe phréatique',
  resume: 'Pompe à chaleur sur nappe phréatique, récupération de chaleur sur l\'eau des douches, centrale de traitement d\'air des vestiaires et régulation selon le CO₂.',
  source: 'D\'après le sujet de BTS FED, session 2025',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées.',
  presentation: 'Une ville fait construire un centre aquatique : plusieurs bassins, un espace bien-être et des vestiaires. Le maître d\'ouvrage demande un bâtiment sobre en énergie.<br/><br/>La chaleur vient d\'abord d\'une pompe à chaleur eau-eau raccordée à la nappe phréatique. Une chaudière au gaz fait l\'appoint. La chaleur de l\'eau des douches est récupérée pour préchauffer l\'eau chaude sanitaire. Les vestiaires sont ventilés par une centrale double flux.<br/><br/>Un stagiaire a commencé l\'étude, puis il est parti. Tu reprends son dossier : tu dois vérifier ses choix et ses calculs. Les cinq parties sont indépendantes.<br/><br/>Pour l\'eau, on prendra partout $\\rho = 1\\,000\\ \\text{kg/m}^3$ et $c = 4{,}18\\ \\text{kJ/(kg·K)}$.',
  documents: [
    {
      titre: 'Document 1. Pompe à chaleur sur nappe',
      html: `<svg viewBox="0 0 360 212" role="img" aria-labelledby="ca1-t ca1-d"><title id="ca1-t">Forage, échangeur et pompe à chaleur</title><desc id="ca1-d">L'eau de la nappe traverse un échangeur B et repart dans la nappe. De l'autre côté, une boucle d'eau relie l'échangeur, les batteries froides et l'évaporateur de la pompe à chaleur. Le condenseur alimente un ballon tampon.</desc>
<path class="trait-doux" d="M94 110H4M4 150H94M116 110H180M116 150H272M180 110V54M215 54V150M312 168V200H180V110M290 64V36M335 64V36M312 100V132"/>
<path class="pointille" d="M180 84H215"/>
<rect class="point" x="94" y="94" width="22" height="72"/>
<path class="trait" d="M94 166L116 94"/>
<text class="accent" x="105" y="87" font-size="13" text-anchor="middle">B</text>
<text class="texte" x="2" y="98" font-size="13">Rejet</text>
<text class="texte" x="2" y="172" font-size="13">Pompage</text>
<text class="texte-doux" x="2" y="198" font-size="13">Nappe phréatique</text>
<path class="trait-doux" d="M19 106L12 110L19 114"/>
<path class="trait-doux" d="M17 146L24 150L17 154"/>
<path class="point" d="M44 104V116L60 104V116Z"/>
<path class="trait" d="M44 118L60 100"/>
<text class="accent" x="52" y="94" font-size="13" text-anchor="middle">E</text>
<text class="texte-doux" x="79" y="104" font-size="13" text-anchor="middle">8 °C</text>
<text class="texte-doux" x="76" y="166" font-size="13" text-anchor="middle">13 °C</text>
<text class="texte-doux" x="135" y="104" font-size="13" text-anchor="middle">7 °C</text>
<text class="texte-doux" x="138" y="170" font-size="13" text-anchor="middle">12 °C</text>
<path class="trait-doux" d="M157 106L150 110L157 114"/>
<rect class="point" x="150" y="142" width="16" height="16"/>
<path class="pointille" d="M150 158L166 142"/>
<text class="accent" x="158" y="137" font-size="13" text-anchor="middle">C</text>
<circle class="trait-doux" cx="180" cy="110" r="1.5"/>
<circle class="trait-doux" cx="215" cy="150" r="1.5"/>
<path class="trait-doux" d="M176 71L180 64L184 71"/>
<path class="trait-doux" d="M211 69L215 76L219 69"/>
<circle class="point" cx="197.5" cy="84" r="9"/>
<text class="accent" x="197.5" y="88.5" font-size="13" text-anchor="middle">A</text>
<rect class="point" x="150" y="20" width="95" height="34"/>
<text class="texte" x="197.5" y="34" font-size="13" text-anchor="middle">Batteries</text>
<text class="texte" x="197.5" y="49" font-size="13" text-anchor="middle">froides CTA</text>
<rect class="point" x="231" y="132" width="24" height="36"/>
<circle class="point" cx="243" cy="141" r="7"/>
<path class="trait" d="M239.64 135.4L250 141L239.64 146.6"/>
<circle class="point" cx="243" cy="159" r="7"/>
<path class="trait" d="M239.64 153.4L250 159L239.64 164.6"/>
<text class="accent" x="243" y="126" font-size="13" text-anchor="middle">D</text>
<rect class="point" x="272" y="64" width="80" height="36"/>
<text class="texte" x="312" y="79" font-size="13" text-anchor="middle">Condenseur</text>
<text class="texte" x="312" y="95" font-size="13" text-anchor="middle">446 kW</text>
<rect class="point" x="272" y="132" width="80" height="36"/>
<text class="texte" x="312" y="147" font-size="13" text-anchor="middle">Évaporateur</text>
<text class="texte" x="312" y="163" font-size="13" text-anchor="middle">365 kW</text>
<circle class="point" cx="312" cy="116" r="8"/>
<path class="trait" d="M305.6 119.84L312 108L318.4 119.84"/>
<text class="texte-doux" x="288" y="32" font-size="13" text-anchor="middle">42 °C</text>
<text class="texte-doux" x="336" y="32" font-size="13" text-anchor="middle">35 °C</text>
<text class="texte" x="312" y="14" font-size="13" text-anchor="middle">Ballon tampon</text>
<path class="trait-doux" d="M286 47L290 40L294 47"/>
<path class="trait-doux" d="M331 53L335 60L339 53"/>
<path class="trait-doux" d="M247 196L240 200L247 204"/>
</svg>La puissance de l'échangeur B est de 211 kW. La boucle d'eau des batteries froides a un débit de 26,6 m³/h. Le ballon tampon alimente les planchers chauffants, les batteries de préchauffage de l'air et le préchauffage de l'eau chaude sanitaire.`
    },
    {
      titre: 'Document 2. Récupération de chaleur sur l\'eau des douches',
      html: `<svg viewBox="0 0 360 290" role="img" aria-labelledby="ca2-t ca2-d"><title id="ca2-t">Récupération de chaleur sur les eaux de douche</title><desc id="ca2-d">L'eau tiède des douches descend dans un récupérateur vertical puis part à l'égout. L'eau froide monte dans le récupérateur, rejoint une branche directe, puis traverse un second échangeur alimenté par la pompe à chaleur.</desc>
<path class="trait-doux" d="M320 24V210H200V236M320 50H250V70M250 190V210"/>
<path class="trait-doux" d="M352 262H130V85H230M340 262V175H270M130 165H70M70 145H105V62M40 145H6M40 165H6"/>
<path class="pointille" d="M205 121V85M214 130H300V175"/>
<rect class="point" x="230" y="70" width="40" height="120"/>
<path class="trait" d="M240 78V182M250 78V182M260 78V182"/>
<rect class="point" x="40" y="135" width="30" height="40"/>
<path class="trait" d="M40 175L70 135"/>
<path class="point" d="M280 44V56L296 44V56Z"/>
<path class="point" d="M314 112H326L314 128H326Z"/>
<text class="accent" x="332" y="124" font-size="13">V</text>
<path class="point" d="M232 256V268L248 256V268Z"/>
<path class="trait" d="M232 270L248 252"/>
<text class="accent" x="240" y="246" font-size="13" text-anchor="middle">R</text>
<circle class="point" cx="205" cy="130" r="9"/>
<text class="accent" x="205" y="134.5" font-size="13" text-anchor="middle">I</text>
<circle class="trait-doux" cx="130" cy="165" r="1.5"/>
<circle class="trait-doux" cx="320" cy="50" r="1.5"/>
<circle class="trait-doux" cx="340" cy="262" r="1.5"/>
<circle class="trait-doux" cx="320" cy="210" r="1.5"/>
<path class="trait-doux" d="M316 33L320 40L324 33"/>
<path class="trait-doux" d="M196 229L200 236L204 229"/>
<path class="trait-doux" d="M297 258L290 262L297 266"/>
<path class="trait-doux" d="M336 212L340 205L344 212"/>
<path class="trait-doux" d="M187 81L180 85L187 89"/>
<path class="trait-doux" d="M102 161L95 165L102 169"/>
<path class="trait-doux" d="M101 73L105 66L109 73"/>
<text class="texte" x="356" y="16" font-size="13" text-anchor="end">Eau des douches</text>
<text class="texte" x="192" y="232" font-size="13" text-anchor="end">Égout</text>
<text class="texte" x="178" y="76" font-size="13" text-anchor="middle">10 m³/h</text>
<text class="texte" x="96" y="184" font-size="13" text-anchor="middle">23 m³/h</text>
<text class="texte" x="356" y="282" font-size="13" text-anchor="end">Eau froide sanitaire</text>
<text class="texte" x="105" y="38" font-size="13" text-anchor="middle">Eau préchauffée</text>
<text class="texte" x="105" y="54" font-size="13" text-anchor="middle">vers production</text>
<text class="texte" x="4" y="126" font-size="13">PAC</text>
</svg>L'échangeur relié à la pompe à chaleur (PAC) a une puissance de 202 kW. Le repère I est relié à deux sondes de température et à un débitmètre.`
    },
    {
      titre: 'Document 3. Cahier des charges des vestiaires',
      html: 'Le bâtiment peut accueillir 800 personnes. On estime que 35 % d\'entre elles se trouvent en même temps dans les vestiaires.<br/><br/>Le débit minimal d\'air neuf est de 22 m³/h par occupant. Le cahier des charges ajoute 3 m³/h par occupant dans les vestiaires.<br/><br/>En hiver, l\'air extérieur est à −9 °C et 80 % d\'humidité relative. L\'air est soufflé à 25 °C.'
    },
    {
      titre: 'Document 4. Deux centrales proposées',
      html: '<table><thead><tr><th>Donnée</th><th>Solution 1</th><th>Solution 2</th></tr></thead><tbody><tr><td>Débits de soufflage et d\'extraction</td><td>7 000 m³/h</td><td>7 000 m³/h</td></tr><tr><td>Récupérateur</td><td>Échangeur rotatif</td><td>Échangeur à plaques</td></tr><tr><td>Hiver, air neuf à l\'entrée</td><td>−9 °C</td><td>−9 °C</td></tr><tr><td>Hiver, air neuf à la sortie du récupérateur</td><td>17,63 °C</td><td>9,4 °C</td></tr><tr><td>Hiver, air extrait à l\'entrée</td><td>25 °C</td><td>25 °C</td></tr><tr><td>Efficacité en été</td><td>78,5 %</td><td>60 %</td></tr><tr><td>Batteries électriques</td><td>30 kW réglés et 50 kW en tout ou rien</td><td>30 kW réglés et 50 kW en tout ou rien</td></tr><tr><td>Puissance absorbée par chaque ventilateur</td><td>1,75 kW</td><td>1,75 kW</td></tr></tbody></table>'
    },
    {
      titre: 'Document 5. Centrale retenue',
      html: `<svg viewBox="0 0 360 160" role="img" aria-labelledby="ca3-t ca3-d"><title id="ca3-t">Centrale double flux à échangeur rotatif</title><desc id="ca3-d">Voie du bas, de gauche à droite : point a, roue de récupération, point b, batterie électrique, ventilateur, point c. Voie du haut, de droite à gauche : point d, roue de récupération, ventilateur, point e.</desc>
<path class="trait-doux" d="M350 50H10M10 110H350"/>
<rect class="point" x="120" y="28" width="24" height="104"/>
<path class="trait" d="M120 80H144M132 28V132"/>
<text class="texte" x="132" y="20" font-size="13" text-anchor="middle">Roue</text>
<rect class="point" x="208" y="92" width="30" height="36"/>
<path class="trait" d="M214 110H232"/>
<path class="trait" d="M216 98L230 122"/>
<text class="texte" x="223" y="146" font-size="13" text-anchor="middle">Batterie</text>
<circle class="point" cx="80" cy="50" r="11"/>
<path class="trait" d="M85.28 41.2L69 50L85.28 58.8"/>
<circle class="point" cx="278" cy="110" r="11"/>
<path class="trait" d="M272.72 101.2L289 110L272.72 118.8"/>
<path class="trait-doux" d="M21 46L14 50L21 54"/>
<path class="trait-doux" d="M345 46L338 50L345 54"/>
<path class="trait-doux" d="M41 106L48 110L41 114"/>
<path class="trait-doux" d="M343 106L350 110L343 114"/>
<circle class="point" cx="30" cy="110" r="4"/>
<circle class="point" cx="175" cy="110" r="4"/>
<circle class="point" cx="318" cy="110" r="4"/>
<circle class="point" cx="318" cy="50" r="4"/>
<circle class="point" cx="38" cy="50" r="4"/>
<text class="accent" x="30" y="98" font-size="13" text-anchor="middle">a</text>
<text class="accent" x="175" y="98" font-size="13" text-anchor="middle">b</text>
<text class="accent" x="318" y="98" font-size="13" text-anchor="middle">c</text>
<text class="accent" x="318" y="38" font-size="13" text-anchor="middle">d</text>
<text class="accent" x="38" y="38" font-size="13" text-anchor="middle">e</text>
<text class="texte" x="4" y="132" font-size="13">Dehors</text>
<text class="texte" x="4" y="72" font-size="13">Dehors</text>
<text class="texte" x="356" y="132" font-size="13" text-anchor="end">Vestiaires</text>
<text class="texte" x="356" y="72" font-size="13" text-anchor="end">Vestiaires</text>
</svg>États de l'air relevés en hiver, dans le désordre :<table><thead><tr><th>État</th><th>Température</th><th>Humidité relative</th><th>Humidité absolue</th></tr></thead><tbody><tr><td>1</td><td>25 °C</td><td>45 %</td><td>8,9 g/kg</td></tr><tr><td>2</td><td>17,6 °C</td><td>56 %</td><td>7,0 g/kg</td></tr><tr><td>3</td><td>−9 °C</td><td>80 %</td><td>1,5 g/kg</td></tr><tr><td>4</td><td>25 °C</td><td>36 %</td><td>7,0 g/kg</td></tr><tr><td>5</td><td>−1,6 °C</td><td>90 %</td><td>3,0 g/kg</td></tr></tbody></table>`
    },
    {
      titre: 'Document 6. Régulateur et sondes de CO₂',
      html: '<table><thead><tr><th>Caractéristique</th><th>Régulateur</th><th>Sonde A</th><th>Sonde B</th></tr></thead><tbody><tr><td>Alimentation</td><td>24 V alternatif</td><td>85 à 230 V alternatif</td><td>24 V alternatif</td></tr><tr><td>Grandeurs mesurées</td><td></td><td>CO₂ et température</td><td>CO₂ et température</td></tr><tr><td>Étendue de mesure du CO₂</td><td></td><td>0 à 2 000 ppm</td><td>0 à 2 000 ppm</td></tr><tr><td>Signal</td><td>Entrées analogiques 0-10 V</td><td>Sortie 0-10 V</td><td>Sortie 0-10 V</td></tr><tr><td>Montage</td><td>Dans l\'armoire</td><td>En gaine</td><td>En gaine</td></tr><tr><td>Protection</td><td>IP20</td><td>IP30</td><td>IP65, tige vers le bas</td></tr></tbody></table>Le régulateur communique en Modbus et en BACnet, par liaison série RS485 ou par réseau TCP/IP.'
    },
    {
      titre: 'Document 7. Ventilation selon le CO₂',
      html: 'Les ventilateurs ont deux vitesses. La vitesse réduite est la moitié de la vitesse normale.<br/><br/>À la montée, ils démarrent en vitesse réduite quand le taux de CO₂ dépasse le seuil 1, soit 600 ppm. Ils passent en vitesse normale quand il dépasse le seuil 2, soit 1 000 ppm.<br/><br/>À la descente, ils reviennent en vitesse réduite sous le seuil 2 moins 160 ppm. Ils s\'arrêtent sous le seuil 1 moins 160 ppm.<br/><br/>Taux relevé pour chaque heure d\'une journée :<table><thead><tr><th>Heure</th><th>CO₂ (ppm)</th><th>Heure</th><th>CO₂ (ppm)</th><th>Heure</th><th>CO₂ (ppm)</th></tr></thead><tbody><tr><td>1</td><td>420</td><td>9</td><td>650</td><td>17</td><td>700</td></tr><tr><td>2</td><td>420</td><td>10</td><td>700</td><td>18</td><td>590</td></tr><tr><td>3</td><td>420</td><td>11</td><td>1 040</td><td>19</td><td>800</td></tr><tr><td>4</td><td>420</td><td>12</td><td>1 010</td><td>20</td><td>900</td></tr><tr><td>5</td><td>425</td><td>13</td><td>1 050</td><td>21</td><td>600</td></tr><tr><td>6</td><td>425</td><td>14</td><td>1 100</td><td>22</td><td>500</td></tr><tr><td>7</td><td>430</td><td>15</td><td>950</td><td>23</td><td>430</td></tr><tr><td>8</td><td>560</td><td>16</td><td>800</td><td>24</td><td>420</td></tr></tbody></table>'
    },
    {
      titre: 'Document 8. Batterie électrique de confort',
      html: `<svg viewBox="0 0 360 282" role="img" aria-labelledby="ca4-t ca4-d"><title id="ca4-t">Schéma de principe unifilaire des deux étages de batterie</title><desc id="ca4-d">Le réseau 400 V alimente l'appareil 1, puis trois départs. Premier départ : disjoncteur 25 A, gradateur à triac, étage 1. Deuxième départ : disjoncteur 25 A, appareil 4, étage 2. Troisième départ : appareil 2, appareil 3, appareil 5. L'appareil 5 envoie un signal 0-10 V au gradateur.</desc>
<path class="trait-doux" d="M180 20V50M60 50H310M60 50V230M180 50V230M300 50V178"/>
<path class="pointille" d="M262 196H84V152M104 136H168"/>
<text class="texte" x="192" y="16" font-size="13">400 V triphasé</text>
<rect class="point" x="171" y="24" width="18" height="18"/>
<path class="trait" d="M171 33H189"/>
<text class="accent" x="196" y="38" font-size="13">1</text>
<rect class="point" x="51" y="68" width="18" height="22"/>
<path class="trait" d="M60 72L55 80L60 86"/>
<text class="texte" x="74" y="84" font-size="13">25 A</text>
<rect class="point" x="171" y="68" width="18" height="22"/>
<path class="trait" d="M180 72L175 80L180 86"/>
<text class="texte" x="194" y="84" font-size="13">25 A</text>
<rect class="point" x="291" y="68" width="18" height="22"/>
<path class="trait" d="M300 72L295 80L300 86"/>
<text class="accent" x="314" y="84" font-size="13">2</text>
<rect class="point" x="16" y="120" width="88" height="32"/>
<text class="texte" x="60" y="140" font-size="13" text-anchor="middle">Gradateur</text>
<text class="texte-doux" x="136" y="128" font-size="13" text-anchor="middle">carte</text>
<rect class="point" x="168" y="124" width="24" height="24"/>
<path class="trait" d="M180 126V130L174 142M180 142V146"/>
<text class="accent" x="198" y="141" font-size="13">4</text>
<circle class="point" cx="300" cy="124" r="10"/>
<circle class="point" cx="300" cy="136" r="10"/>
<text class="accent" x="316" y="135" font-size="13">3</text>
<rect class="point" x="262" y="178" width="76" height="34"/>
<text class="accent" x="300" y="200" font-size="13" text-anchor="middle">5</text>
<rect class="point" x="24" y="230" width="72" height="38"/>
<text class="texte" x="60" y="246" font-size="13" text-anchor="middle">Étage 1</text>
<text class="texte" x="60" y="262" font-size="13" text-anchor="middle">15 kW</text>
<rect class="point" x="144" y="230" width="72" height="38"/>
<text class="texte" x="180" y="246" font-size="13" text-anchor="middle">Étage 2</text>
<text class="texte" x="180" y="262" font-size="13" text-anchor="middle">15 kW</text>
<text class="texte" x="196" y="190" font-size="13">0-10 V</text>
<text class="texte-doux" x="300" y="230" font-size="13" text-anchor="middle">vers la GTC</text>
</svg>Le régulateur demande de 0 à 30 kW avec un signal proportionnel de 0 à 10 V.<br/><br/>Le gradateur à triac règle l'étage 1. Quand l'étage 1 atteint 100 %, la carte du gradateur ferme l'appareil 4 : l'étage 2 fonctionne à pleine puissance. Le gradateur repart alors de 0 % et règle le complément.<br/><br/>Le gradateur et l'appareil 4 supportent 25 A chacun. Les deux étages doivent avoir la même puissance.<table><thead><tr><th>Batterie triphasée 400 V</th><th>Intensité</th></tr></thead><tbody><tr><td>15 kW</td><td>21,6 A</td></tr><tr><td>20 kW</td><td>28,9 A</td></tr><tr><td>30 kW</td><td>43,3 A</td></tr></tbody></table>`
    }
  ],
  parties: [
    {
      titre: 'Analyse du dossier',
      intro: 'Tu découvres le dossier laissé par le stagiaire.',
      questions: [
        {
          enonce: 'Le dossier de consultation contient les plans, les pièces administratives et un fichier nommé DPGF. Le document qui décrit précisément les travaux et les matériels du lot fluides manque. Donne le sigle et la signification de ce document, puis la signification de DCE et de DPGF.',
          documents: [],
          points: 0.75,
          correction: [
            'Le document manquant est le CCTP : cahier des clauses techniques particulières.',
            'DCE signifie « dossier de consultation des entreprises ». C\'est l\'ensemble des pièces remises aux entreprises pour préparer leur offre.',
            'DPGF signifie « décomposition du prix global et forfaitaire ». Elle détaille le prix de l\'offre, poste par poste.'
          ]
        },
        {
          enonce: 'Sur la façade, le plan porte l\'indication « Niv. 23,80 NGF, ± 0,00 m » au seuil de l\'entrée. Que signifie-t-elle ?',
          documents: [],
          points: 0.5,
          correction: [
            'NGF signifie « nivellement général de la France » : c\'est la référence officielle des altitudes.',
            'Le seuil de l\'entrée est à 23,80 m d\'altitude. Ce niveau sert de zéro pour toutes les hauteurs du bâtiment.'
          ]
        },
        {
          enonce: 'Quelles sources d\'énergie servent à produire la chaleur du centre aquatique ?',
          documents: [0],
          points: 0.5,
          correction: [
            'La pompe à chaleur utilise de l\'électricité pour son compresseur et de la chaleur gratuite prise dans la nappe phréatique.',
            'La chaudière d\'appoint utilise du gaz.'
          ]
        }
      ]
    },
    {
      titre: 'Pompe à chaleur sur nappe phréatique',
      intro: 'De l\'eau est pompée dans la nappe à 13 °C, puis rejetée dans la même nappe.',
      questions: [
        {
          enonce: 'Explique comment l\'eau de la nappe participe à la production de chaleur. Précise le rôle de l\'échangeur B et la raison pour laquelle il est indispensable.',
          documents: [0],
          points: 0.75,
          correction: [
            'La nappe est la source froide de la pompe à chaleur. Son eau cède de la chaleur à la boucle d\'eau dans l\'échangeur B : elle passe de 13 à 8 °C.',
            'La boucle transporte cette chaleur jusqu\'à l\'évaporateur, où le fluide frigorigène s\'évapore. Le compresseur élève la température, puis le condenseur cède la chaleur au circuit à 42 °C.',
            'L\'échangeur B sépare l\'eau de la nappe et l\'eau de l\'installation. Il empêche de polluer la nappe et protège la pompe à chaleur des impuretés de l\'eau pompée.'
          ]
        },
        {
          enonce: 'Pour chacun des trois réseaux du document 1, donne le régime de températures et l\'utilité : réseau de la nappe, boucle d\'eau glacée, circuit du condenseur.',
          documents: [0],
          points: 0.75,
          correction: [
            '<table><thead><tr><th>Réseau</th><th>Régime</th><th>Utilité</th></tr></thead><tbody><tr><td>Nappe</td><td>13 / 8 °C</td><td>Fournir la chaleur prise dans la nappe</td></tr><tr><td>Boucle d\'eau glacée</td><td>7 / 12 °C</td><td>Alimenter les batteries froides qui déshumidifient l\'air et transporter la chaleur vers l\'évaporateur</td></tr><tr><td>Circuit du condenseur</td><td>42 / 35 °C</td><td>Chauffer les planchers, l\'air et l\'eau sanitaire à travers le ballon tampon</td></tr></tbody></table>'
          ]
        },
        {
          enonce: 'Donne le nom et la fonction des composants repérés A, C, D et E.',
          documents: [0],
          points: 0.75,
          correction: [
            '<table><thead><tr><th>Repère</th><th>Nom</th><th>Fonction</th></tr></thead><tbody><tr><td>A</td><td>Compteur d\'énergie thermique</td><td>Mesure le débit et les deux températures du circuit des batteries froides, puis calcule l\'énergie échangée</td></tr><tr><td>C</td><td>Filtre</td><td>Retient les particules pour protéger la pompe et l\'évaporateur</td></tr><tr><td>D</td><td>Pompe double</td><td>Fait circuler l\'eau ; la seconde pompe prend le relais en cas de panne</td></tr><tr><td>E</td><td>Vanne de réglage</td><td>Règle le débit d\'eau de la nappe en créant une perte de charge</td></tr></tbody></table>'
          ]
        },
        {
          enonce: 'Calcule la puissance électrique absorbée par le compresseur, en supposant qu\'elle passe entièrement dans le fluide. Déduis-en le coefficient de performance de la pompe à chaleur.',
          documents: [0],
          points: 0.75,
          correction: [
            'Bilan de la pompe à chaleur :$$\\begin{aligned} P_{\\text{élec}} &= P_{\\text{chaud}} - P_{\\text{froid}} \\\\[8pt] P_{\\text{élec}} &= 446 - 365 = 81\\ \\text{kW} \\end{aligned}$$',
            'Coefficient de performance :$$\\begin{aligned} COP &= \\dfrac{P_{\\text{chaud}}}{P_{\\text{élec}}} = \\dfrac{446}{81} \\\\[8pt] COP &\\approx 5{,}5 \\end{aligned}$$',
            'Pour 1 kWh d\'électricité, la pompe à chaleur fournit environ 5,5 kWh de chaleur.'
          ]
        },
        {
          enonce: 'Calcule le débit d\'eau à pomper dans la nappe, en m³/h. Vérifie ensuite que la nappe et les batteries froides apportent ensemble la puissance de l\'évaporateur.',
          documents: [0],
          points: 1,
          correction: [
            'Débit pompé dans la nappe :$$\\begin{aligned} q_m &= \\dfrac{P}{c \\times \\Delta\\theta} \\\\[8pt] q_m &= \\dfrac{211}{4{,}18 \\times (13 - 8)} \\\\[8pt] q_m &\\approx 10{,}1\\ \\text{kg/s} \\\\[8pt] q_v &= \\dfrac{10{,}096 \\times 3\\,600}{1\\,000} \\\\[8pt] q_v &\\approx 36{,}3\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
            'Puissance prise à l\'air par les batteries froides :$$\\begin{aligned} P &= \\dfrac{26{,}6 \\times 1\\,000}{3\\,600} \\times 4{,}18 \\times 5 \\\\[8pt] P &\\approx 154\\ \\text{kW} \\end{aligned}$$',
            'Total :$$\\begin{aligned} 211 + 154 &= 365\\ \\text{kW} \\end{aligned}$$',
            'Les deux sources couvrent exactement les 365 kW de l\'évaporateur.'
          ]
        },
        {
          enonce: 'L\'air humide des bassins passe dans une batterie froide, puis dans une batterie chaude. Explique le principe de cette déshumidification et donne son avantage quand les deux batteries sont reliées à la même pompe à chaleur.',
          documents: [0],
          points: 0.75,
          correction: [
            'La batterie froide refroidit l\'air sous sa température de rosée. Une partie de la vapeur d\'eau se condense et l\'air devient plus sec.',
            'La batterie chaude remonte ensuite l\'air à la température de soufflage.',
            'La chaleur prise à l\'air par la batterie froide alimente l\'évaporateur. Le condenseur la rend à la batterie chaude. La même pompe à chaleur produit donc le froid et le chaud utiles, ce qui économise l\'énergie.'
          ]
        },
        {
          enonce: 'On compare cette solution à une pompe à chaleur « à eau perdue », qui utiliserait l\'eau de la ville au lieu de la nappe. Le forage éviterait l\'achat de 19 000 à 21 000 m³ d\'eau par an, soit 17 000 à 23 000 € d\'économie. Son surcoût est compris entre 46 000 et 51 000 €. La ville exige un temps de retour inférieur à 4 ans. La solution est-elle acceptable ? Donne aussi un atout et une faiblesse du forage.',
          documents: [],
          points: 1,
          correction: [
            'On prend le cas le plus défavorable : le plus grand surcoût et la plus petite économie.',
            '$$\\begin{aligned} t &= \\dfrac{\\text{surcoût}}{\\text{économie annuelle}} \\\\[8pt] t &= \\dfrac{51\\,000}{17\\,000} = 3\\ \\text{ans} \\end{aligned}$$',
            'Même dans ce cas, le temps de retour est inférieur à 4 ans. La solution est acceptable.',
            'Atout : l\'eau de la nappe est gratuite et elle y retourne. On ne gaspille pas d\'eau potable et on ne paie pas son évacuation.',
            'Faiblesse : le forage coûte cher, demande un échangeur et des autorisations, et dépend du débit réel de la nappe.'
          ]
        }
      ]
    },
    {
      titre: 'Récupération de chaleur sur l\'eau des douches',
      intro: 'L\'eau des douches s\'écoule encore tiède. C\'est une eau grise : elle ne contient pas de matières fécales.',
      questions: [
        {
          enonce: 'Explique le fonctionnement du récupérateur : d\'où viennent les deux fluides, où vont-ils et dans quel sens passe la chaleur ?',
          documents: [1],
          points: 0.75,
          correction: [
            'L\'eau des douches descend par gravité dans le récupérateur, encore tiède, vers 30 °C. Elle part ensuite à l\'égout.',
            'L\'eau froide sanitaire entre en bas et sort en haut. Elle rejoint ensuite la production d\'eau chaude sanitaire.',
            'La chaleur passe de l\'eau des douches à l\'eau froide, à travers la paroi des tubes. Les deux eaux ne se mélangent jamais et circulent en sens inverse, ce qui améliore l\'échange.'
          ]
        },
        {
          enonce: 'Donne le rôle de la vanne V, normalement fermée, et celui de l\'appareil I.',
          documents: [1],
          points: 0.75,
          correction: [
            'La vanne V est sur le bipasse du récupérateur. On l\'ouvre pendant l\'entretien : l\'eau des douches part directement à l\'égout et les vestiaires restent utilisables.',
            'L\'appareil I est un compteur d\'énergie, aussi appelé intégrateur. Il mesure le débit et les températures d\'entrée et de sortie de l\'eau froide, puis calcule l\'énergie récupérée. Il permet de vérifier l\'économie réelle.'
          ]
        },
        {
          enonce: 'Quel débit d\'eau froide passe par la branche directe, sans traverser le récupérateur ? Quel appareil règle la répartition, et comment ? Calcule enfin de combien de degrés l\'échangeur relié à la pompe à chaleur élève la température de l\'eau.',
          documents: [1],
          points: 1,
          correction: [
            'Débit de la branche directe :$$\\begin{aligned} q_v &= 23 - 10 = 13\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
            'La vanne de réglage R, placée sur la branche directe, répartit les débits. Quand on la ferme un peu, la perte de charge de cette branche augmente : une plus grande part de l\'eau passe par le récupérateur.',
            'Élévation de température dans l\'échangeur :$$\\begin{aligned} q_m &= \\dfrac{23 \\times 1\\,000}{3\\,600} = 6{,}39\\ \\text{kg/s} \\\\[8pt] \\Delta\\theta &= \\dfrac{P}{q_m \\times c} = \\dfrac{202}{6{,}39 \\times 4{,}18} \\\\[8pt] \\Delta\\theta &\\approx 7{,}6\\ \\text{°C} \\end{aligned}$$'
          ]
        }
      ]
    },
    {
      titre: 'Centrale de traitement d\'air des vestiaires',
      intro: 'La centrale souffle uniquement de l\'air neuf. Elle récupère la chaleur de l\'air extrait.',
      questions: [
        {
          enonce: 'Calcule le débit d\'air neuf nécessaire aux vestiaires.',
          documents: [2],
          points: 0.5,
          correction: [
            'Nombre d\'occupants :$$\\begin{aligned} n &= 800 \\times 0{,}35 = 280 \\end{aligned}$$',
            'Débit d\'air neuf :$$\\begin{aligned} q_v &= n \\times (22 + 3) \\\\[8pt] q_v &= 280 \\times 25 = 7\\,000\\ \\text{m}^3\\text{/h} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Calcule l\'efficacité du récupérateur de chaque solution en hiver. Rappel : l\'efficacité est le rapport entre l\'élévation de température de l\'air neuf et l\'écart entre l\'air extrait et l\'air neuf à l\'entrée. Justifie le choix de la solution 1.',
          documents: [3],
          points: 1,
          correction: [
            'Solution 1 :$$\\begin{aligned} \\varepsilon_1 &= \\dfrac{17{,}63 - (-9)}{25 - (-9)} \\\\[8pt] \\varepsilon_1 &= \\dfrac{26{,}63}{34} \\approx 78{,}3\\ \\% \\end{aligned}$$',
            'Solution 2 :$$\\begin{aligned} \\varepsilon_2 &= \\dfrac{9{,}4 - (-9)}{25 - (-9)} \\\\[8pt] \\varepsilon_2 &= \\dfrac{18{,}4}{34} \\approx 54\\ \\% \\end{aligned}$$',
            'Les deux centrales diffèrent par leur récupérateur. L\'échangeur rotatif récupère beaucoup plus de chaleur, en hiver comme en été (78,5 % contre 60 %). La batterie électrique travaille moins : la solution 1 est la meilleure.'
          ]
        },
        {
          enonce: 'Associe chaque état d\'air du tableau à un point a, b, c, d ou e du schéma. Trace ensuite l\'allure de l\'évolution de l\'air neuf, avec la température en abscisse et l\'humidité absolue en ordonnée. Nomme les composants traversés.',
          documents: [4],
          points: 1,
          correction: [
            '<table><thead><tr><th>Point</th><th>État</th><th>Nom</th></tr></thead><tbody><tr><td>a</td><td>3</td><td>Air neuf</td></tr><tr><td>b</td><td>2</td><td>Air neuf à la sortie de la roue</td></tr><tr><td>c</td><td>4</td><td>Air soufflé</td></tr><tr><td>d</td><td>1</td><td>Air extrait des vestiaires</td></tr><tr><td>e</td><td>5</td><td>Air rejeté</td></tr></tbody></table>',
            'Les états 1 et 4 sont tous deux à 25 °C. On les distingue par l\'humidité absolue : la batterie électrique n\'ajoute pas d\'eau, donc c a la même humidité absolue que b, soit 7,0 g/kg.',
            `<svg viewBox="0 0 360 234" role="img" aria-labelledby="ca5-t ca5-d"><title id="ca5-t">Évolution de l'air neuf en hiver</title><desc id="ca5-d">Du point a, −9 °C, au point b, 17,6 °C, la température et l'humidité absolue augmentent dans la roue. Du point b au point c, 25 °C, le segment est horizontal.</desc>
<path class="axe" d="M40 20V190H345"/>
<path class="trait" d="M62.8 160L264.96000000000004 50"/>
<path class="chaud" d="M264.96000000000004 50H321.2"/>
<circle class="point" cx="62.8" cy="160" r="4"/>
<circle class="point" cx="264.96000000000004" cy="50" r="4"/>
<circle class="point" cx="321.2" cy="50" r="4"/>
<text class="accent" x="58.8" y="148" font-size="13" text-anchor="middle">a</text>
<text class="accent" x="264.96000000000004" y="38" font-size="13" text-anchor="middle">b</text>
<text class="accent" x="321.2" y="38" font-size="13" text-anchor="middle">c</text>
<text class="texte" x="180" y="120" font-size="13">Roue</text>
<text class="texte" x="293" y="70" font-size="13" text-anchor="middle">Batterie</text>
<text class="texte-doux" x="46" y="16" font-size="13">r (g/kg air sec)</text>
<text class="texte" x="62.8" y="206" font-size="13" text-anchor="middle">−9</text>
<text class="texte" x="264.96000000000004" y="206" font-size="13" text-anchor="middle">17,6</text>
<text class="texte" x="321.2" y="206" font-size="13" text-anchor="middle">25</text>
<text class="texte-doux" x="345" y="228" font-size="13" text-anchor="end">Température (°C)</text>
</svg>`,
            'De a à b, la roue réchauffe l\'air et l\'humidifie avec une partie de l\'eau de l\'air extrait. De b à c, la batterie électrique chauffe à humidité absolue constante.'
          ]
        },
        {
          enonce: 'Le stagiaire a laissé cette note pour la batterie électrique : « $q_m = \\dfrac{7\\,000}{0{,}835 \\times 3\\,600} = 2{,}32\\ \\text{kg/s}$, puis $\\Delta h = 7\\ \\text{kJ/kg}$ lu sur le diagramme, donc $P = 16{,}24\\ \\text{kW}$ ». Que représentent les nombres 7 000 et 0,835 ? Refais le calcul et corrige-le si nécessaire.',
          documents: [],
          points: 1,
          correction: [
            '7 000 est le débit volumique d\'air, en m³/h. 0,835 est le volume spécifique de l\'air, en m³ par kilogramme d\'air sec.',
            'Débit massique :$$\\begin{aligned} q_m &= \\dfrac{7\\,000}{0{,}835 \\times 3\\,600} \\\\[8pt] q_m &\\approx 2{,}33\\ \\text{kg/s} \\end{aligned}$$',
            'Puissance :$$\\begin{aligned} P &= q_m \\times \\Delta h \\\\[8pt] P &= 2{,}33 \\times 7 \\\\[8pt] P &\\approx 16{,}3\\ \\text{kW} \\end{aligned}$$',
            'La méthode est juste. Le stagiaire a coupé le débit au lieu de l\'arrondir : 2,3287 s\'arrondit à 2,33 kg/s. La puissance corrigée est de 16,3 kW.<br/><br/>Une lecture un peu différente du diagramme, par exemple 7,5 kJ/kg, donne 17,5 kW : ce résultat convient aussi.'
          ]
        },
        {
          enonce: 'La centrale possède 80 kW de batteries électriques, bien plus que les 16,3 kW calculés. Montre par un calcul dans quel cas cette puissance est nécessaire, avec −9 °C dehors. On prendra $q_m = 2{,}33\\ \\text{kg/s}$ et $c_p = 1\\ \\text{kJ/(kg·K)}$ pour l\'air.',
          documents: [3, 4],
          points: 1,
          correction: [
            'Si la roue est en panne, l\'air neuf arrive sur les batteries à −9 °C au lieu de 17,6 °C.',
            'Puissance pour le chauffer jusqu\'à 25 °C :$$\\begin{aligned} P &= q_m \\times c_p \\times \\Delta\\theta \\\\[8pt] P &= 2{,}33 \\times 1 \\times (25 - (-9)) \\\\[8pt] P &\\approx 79\\ \\text{kW} \\end{aligned}$$',
            'Les 80 kW permettent donc de garder 25 °C au soufflage quand la roue ne tourne plus. En marche normale, les 50 kW en tout ou rien restent à l\'arrêt.'
          ]
        }
      ]
    },
    {
      titre: 'Régulation de la centrale',
      intro: 'La ventilation s\'adapte au nombre d\'occupants grâce à une sonde de CO₂. L\'étage de confort de la batterie fait 30 kW.',
      questions: [
        {
          enonce: 'Compare les deux sondes : grandeurs mesurées, signal, alimentation. Sont-elles compatibles avec le régulateur ? Laquelle est la plus simple à raccorder ?',
          documents: [5],
          points: 0.75,
          correction: [
            'Les deux sondes mesurent le CO₂ et la température, et envoient un signal 0-10 V. Le régulateur accepte ce signal sur ses entrées analogiques : les deux sont compatibles.',
            'La sonde A demande une alimentation séparée de 85 à 230 V. La sonde B fonctionne en 24 V, comme le régulateur : elle utilise la même alimentation. Elle est aussi mieux protégée contre l\'humidité (IP65).',
            'La sonde B est la plus simple à raccorder et la mieux adaptée à un vestiaire de piscine.'
          ]
        },
        {
          enonce: 'Sur quelle gaine faut-il placer la sonde de CO₂, et pourquoi ? Trace la courbe de sa tension de sortie, proportionnelle au taux de CO₂, puis calcule la tension pour 600 ppm.',
          documents: [5],
          points: 0.75,
          correction: [
            'La sonde se place sur la gaine d\'air extrait. Cet air vient des vestiaires et son taux de CO₂ dépend du nombre d\'occupants. Dans la gaine de soufflage, elle mesurerait l\'air neuf.',
            `<svg viewBox="0 0 360 206" role="img" aria-labelledby="ca6-t ca6-d"><title id="ca6-t">Signal de sortie de la sonde</title><desc id="ca6-d">Droite qui passe par 0 V à 0 ppm et 10 V à 2 000 ppm. À 600 ppm, le signal vaut 3 V.</desc>
<path class="axe" d="M45 20V160H345"/>
<path class="pointille" d="M129 160V118H45"/>
<path class="trait" d="M45 160L325 20"/>
<circle class="point" cx="129" cy="118" r="4"/>
<text class="texte" x="45" y="177" font-size="13" text-anchor="middle">0</text>
<text class="texte" x="129" y="177" font-size="13" text-anchor="middle">600</text>
<text class="texte" x="325" y="177" font-size="13" text-anchor="middle">2 000</text>
<text class="texte" x="38" y="164" font-size="13" text-anchor="end">0</text>
<text class="texte" x="38" y="122" font-size="13" text-anchor="end">3</text>
<text class="texte" x="38" y="26" font-size="13" text-anchor="end">10</text>
<path class="pointille" d="M45 20H325V160"/>
<text class="texte-doux" x="52" y="14" font-size="13">Tension (V)</text>
<text class="texte-doux" x="345" y="199" font-size="13" text-anchor="end">CO₂ (ppm)</text>
</svg>`,
            'Tension pour 600 ppm :$$\\begin{aligned} U &= \\dfrac{10}{2\\,000} \\times 600 = 3\\ \\text{V} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Calcule les quatre seuils de fonctionnement des ventilateurs. Donne ensuite, pour chaque heure de la journée, l\'état des ventilateurs, puis le nombre d\'heures dans chaque état.',
          documents: [6],
          points: 1,
          correction: [
            '<table><thead><tr><th>Action</th><th>Seuil</th></tr></thead><tbody><tr><td>Démarrage en vitesse réduite</td><td>600 ppm</td></tr><tr><td>Passage en vitesse normale</td><td>1 000 ppm</td></tr><tr><td>Retour en vitesse réduite</td><td>1 000 − 160 = 840 ppm</td></tr><tr><td>Arrêt</td><td>600 − 160 = 440 ppm</td></tr></tbody></table>',
            '<table><thead><tr><th>Heures</th><th>État</th><th>Raison</th></tr></thead><tbody><tr><td>1 à 8</td><td>Arrêt</td><td>Le taux ne dépasse pas encore 600 ppm</td></tr><tr><td>9 et 10</td><td>Vitesse réduite</td><td>Le taux a dépassé 600 ppm</td></tr><tr><td>11 à 15</td><td>Vitesse normale</td><td>Le taux a dépassé 1 000 ppm, puis reste au-dessus de 840 ppm</td></tr><tr><td>16 à 22</td><td>Vitesse réduite</td><td>Le taux est passé sous 840 ppm et reste au-dessus de 440 ppm</td></tr><tr><td>23 et 24</td><td>Arrêt</td><td>Le taux est passé sous 440 ppm</td></tr></tbody></table>',
            'Total : 5 h en vitesse normale, 9 h en vitesse réduite et 10 h à l\'arrêt.',
            'Deux heures demandent de l\'attention. À 15 h, 950 ppm reste au-dessus de 840 ppm : la vitesse normale continue. À 18 h, 590 ppm reste au-dessus de 440 ppm : les ventilateurs ne s\'arrêtent pas.'
          ]
        },
        {
          enonce: 'La puissance absorbée par un ventilateur est proportionnelle au cube de sa vitesse. Calcule l\'énergie consommée ce jour-là par les deux ventilateurs, puis compare-la à une marche permanente en vitesse normale. Cite une autre économie apportée par cette régulation.',
          documents: [3, 6],
          points: 0.75,
          correction: [
            'Puissance des deux ventilateurs en vitesse normale :$$\\begin{aligned} P_1 &= 2 \\times 1{,}75 = 3{,}5\\ \\text{kW} \\end{aligned}$$',
            'Puissance en vitesse réduite, soit la moitié de la vitesse :$$\\begin{aligned} P_2 &= 3{,}5 \\times \\left(\\dfrac{1}{2}\\right)^3 \\\\[8pt] P_2 &\\approx 0{,}44\\ \\text{kW} \\end{aligned}$$',
            'Énergie avec la régulation :$$\\begin{aligned} E &= 3{,}5 \\times 5 + 0{,}44 \\times 9 \\\\[8pt] E &\\approx 21{,}5\\ \\text{kWh} \\end{aligned}$$',
            'Énergie en marche permanente :$$\\begin{aligned} E_0 &= 3{,}5 \\times 24 = 84\\ \\text{kWh} \\end{aligned}$$',
            'La régulation économise environ 62,5 kWh dans la journée, soit près de 75 %.',
            'Autre économie : le débit d\'air neuf diminue. Il y a moins d\'air froid à chauffer, donc la batterie électrique consomme moins.'
          ]
        },
        {
          enonce: 'Donne le nom et la fonction des appareils repérés 1 à 5.',
          documents: [7],
          points: 0.75,
          correction: [
            '<table><thead><tr><th>Repère</th><th>Nom</th><th>Fonction</th></tr></thead><tbody><tr><td>1</td><td>Sectionneur à fusibles</td><td>Isole toute l\'armoire et la protège contre les courts-circuits</td></tr><tr><td>2</td><td>Disjoncteur</td><td>Protège le transformateur contre les surcharges et les courts-circuits</td></tr><tr><td>3</td><td>Transformateur</td><td>Abaisse la tension de 400 V à 24 V</td></tr><tr><td>4</td><td>Contacteur</td><td>Alimente ou coupe l\'étage 2</td></tr><tr><td>5</td><td>Régulateur</td><td>Compare la température à la consigne et commande la batterie</td></tr></tbody></table>'
          ]
        },
        {
          enonce: 'Vérifie par le calcul l\'intensité de la batterie de 15 kW. Justifie le choix de deux étages de 15 kW plutôt qu\'une seule batterie de 30 kW.',
          documents: [7],
          points: 0.5,
          correction: [
            'Une résistance a un facteur de puissance égal à 1 :$$\\begin{aligned} I &= \\dfrac{P}{\\sqrt{3} \\times U} \\\\[8pt] I &= \\dfrac{15\\,000}{\\sqrt{3} \\times 400} \\\\[8pt] I &\\approx 21{,}7\\ \\text{A} \\end{aligned}$$',
            'On retrouve la valeur du document (21,6 A). Elle est inférieure à la limite de 25 A.',
            'Une batterie de 30 kW demanderait 43,3 A : le gradateur ne le supporterait pas. Deux étages égaux de 15 kW respectent la limite et la règle d\'égalité des puissances.'
          ]
        },
        {
          enonce: 'Pour un besoin de 10 kW, puis de 20 kW, calcule le signal envoyé par le régulateur. Explique quels étages fonctionnent et à quel pourcentage.',
          documents: [7],
          points: 0.75,
          correction: [
            'Besoin de 10 kW :$$\\begin{aligned} U &= \\dfrac{10}{30} \\times 10 \\approx 3{,}3\\ \\text{V} \\end{aligned}$$',
            'L\'étage 1 suffit. Le gradateur le règle à $\\dfrac{10}{15} \\approx 67\\ \\%$. L\'étage 2 est coupé.',
            'Besoin de 20 kW :$$\\begin{aligned} U &= \\dfrac{20}{30} \\times 10 \\approx 6{,}7\\ \\text{V} \\end{aligned}$$',
            'L\'étage 1 ne suffit plus. La carte du gradateur alimente la bobine du contacteur : l\'étage 2 donne 15 kW en continu.',
            'Le gradateur règle le complément sur l\'étage 1 : 5 kW, soit $\\dfrac{5}{15} \\approx 33\\ \\%$.'
          ]
        },
        {
          enonce: 'Le régulateur doit être relié à la gestion technique du bâtiment. Cite un protocole possible.',
          documents: [5],
          points: 0.25,
          correction: [
            'Le régulateur accepte Modbus ou BACnet, par liaison série RS485 ou par réseau TCP/IP. Une seule de ces réponses suffit.'
          ]
        }
      ]
    }
  ]
});
