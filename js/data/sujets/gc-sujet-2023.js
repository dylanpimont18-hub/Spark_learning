/* =========================================================
   Spark Learning – data/sujets/gc-sujet-2023.js
   Sujet d'entraînement de génie climatique : un centre aquatique
   ========================================================= */

window.SUJETS.push({
  id: 'gc-sujet-2023',
  subject: 'fed',
  title: 'Centre aquatique et hall de piscine',
  resume: 'Production de chaleur, préchauffage de l\'eau sanitaire, déshumidification thermodynamique et régulation du soufflage d\'un hall de piscine.',
  source: 'D\'après le sujet de BTS FED, session 2023',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées.',
  presentation: 'Un centre aquatique comprend deux grands bassins de 375 et 250 m², une pataugeoire de 62 m² et un spa de 6 m². L\'eau est à 29 °C et le hall, de 12 464 m³, est maintenu à 27 °C.<br/><br/>La chaleur est produite par une chaudière à gaz de 650 kW et deux pompes à chaleur (PAC) de 254 kW. Elle alimente l\'eau chaude sanitaire (ECS), les bassins, un plancher chauffant, des radiateurs et des centrales de traitement d\'air (CTA).<br/><br/>L\'évaporation des bassins charge l\'air du hall en humidité. Deux centrales le traitent ensemble : la centrale thermodynamique assèche l\'air avec un groupe froid, la centrale air neuf le renouvelle et le chauffe.<br/><br/>Les cinq parties sont indépendantes.',
  documents: [
    {
      titre: 'Document 1. Besoins et production de chaleur',
      html: '<table><tr><th>Usage</th><th>Puissance</th><th>Hiver</th><th>Été</th></tr><tr><td>ECS</td><td>180 kW</td><td>oui</td><td>oui</td></tr><tr><td>Bassins</td><td>304 kW</td><td>oui</td><td>oui</td></tr><tr><td>Radiateurs</td><td>10 kW</td><td>oui</td><td>non</td></tr><tr><td>CTA</td><td>455 kW</td><td>oui</td><td>non</td></tr><tr><td>Plancher chauffant</td><td>18 kW</td><td>oui</td><td>non</td></tr></table><p>En hiver, la chaudière et les deux PAC peuvent fonctionner. En été, seules les deux PAC fonctionnent.</p><table><tr><th>Circuit</th><th>Départ / retour</th></tr><tr><td>ECS, bassins, CTA</td><td>80 / 60 °C</td></tr><tr><td>Radiateurs</td><td>60 / 45 °C</td></tr><tr><td>Plancher chauffant</td><td>50 / 40 °C</td></tr></table>'
    },
    {
      titre: 'Document 2. Deux montages de vanne trois voies',
      html: `<svg viewBox="0 0 360 216" role="img" aria-labelledby="gcs23-1t gcs23-1d">
<title id="gcs23-1t">Deux montages de vanne trois voies</title>
<desc id="gcs23-1d">Montage 1 : la vanne est sur le départ, elle reçoit l'eau de production et l'eau de retour, puis la pompe alimente l'émetteur. Montage 2 : la vanne est sur le retour, elle reçoit l'eau sortie de l'émetteur et l'eau d'un bipasse branché sur le départ.</desc>
<text class="texte" x="88" y="20" font-size="13" text-anchor="middle">montage 1</text>
<text class="texte" x="268" y="20" font-size="13" text-anchor="middle">montage 2</text>
<path class="chaud" d="M8 60H46M66 60H88M108 60H146V86"/>
<path class="trait" d="M56 60L46 54V66ZM56 60L66 54V66ZM56 60L50 70H62Z"/>
<circle class="trait" cx="98" cy="60" r="10"/><path class="trait" d="M93 51.3L108 60L93 68.7"/>
<rect class="trait" x="134" y="86" width="24" height="44"/>
<path class="froid" d="M146 130V170H8M56 170V70"/>
<circle class="point" cx="56" cy="170" r="4"/>
<path class="chaud" d="M27 56L34 60L27 64"/>
<path class="chaud" d="M127 56L134 60L127 64"/>
<path class="froid" d="M52 119L56 112L60 119"/>
<path class="froid" d="M31 166L24 170L31 174"/>
<path class="chaud" d="M192 60H330V86M236 60V160"/>
<circle class="point" cx="236" cy="60" r="4"/>
<rect class="trait" x="318" y="86" width="24" height="44"/>
<path class="froid" d="M330 130V170H246M226 170H192"/>
<path class="trait" d="M236 170L226 164V176ZM236 170L246 164V176ZM236 170L230 160H242Z"/>
<path class="chaud" d="M207 56L214 60L207 64"/>
<path class="chaud" d="M283 56L290 60L283 64"/>
<path class="chaud" d="M232 113L236 120L240 113"/>
<path class="froid" d="M289 166L282 170L289 174"/>
<path class="froid" d="M211 166L204 170L211 174"/>
<text class="texte" x="8" y="48" font-size="13">départ</text>
<text class="texte" x="8" y="190" font-size="13">retour</text>
<text class="texte" x="192" y="48" font-size="13">départ</text>
<text class="texte" x="192" y="196" font-size="13">retour</text>
<text class="texte" x="126" y="112" font-size="13" text-anchor="end">émetteur</text>
<text class="texte" x="310" y="112" font-size="13" text-anchor="end">émetteur</text>
</svg><p>L'un des montages alimente les radiateurs, l'autre les batteries chaudes des CTA.</p>`
    },
    {
      titre: 'Document 3. Préchauffage de l\'eau chaude sanitaire',
      html: `<svg viewBox="0 0 360 190" role="img" aria-labelledby="gcs23-2t gcs23-2d">
<title id="gcs23-2t">Préchauffage de l'eau chaude sanitaire</title>
<desc id="gcs23-2d">L'eau froide traverse le récupérateur sur les eaux usées, repéré 1, qui possède un bipasse et trois vannes a, b et c. Elle traverse ensuite l'échangeur 2, puis le ballon 3.</desc>
<path class="froid" d="M8 110H43M61 110H76M126 110H137M155 110H188"/>
<path class="trait" d="M28 110V54H84M102 54H170V110"/>
<circle class="point" cx="28" cy="110" r="4"/>
<circle class="point" cx="170" cy="110" r="4"/>
<path class="trait" d="M43 104V116L61 104V116Z"/>
<path class="trait" d="M84 48V60L102 48V60Z"/>
<path class="trait" d="M137 104V116L155 104V116Z"/>
<rect class="trait" x="76" y="92" width="50" height="36"/>
<rect class="trait" x="188" y="92" width="50" height="36"/>
<rect class="trait" x="276" y="62" width="50" height="96"/>
<path class="chaud" d="M238 110H276M326 74H354"/>
<path class="froid" d="M13 106L20 110L13 114"/>
<path class="chaud" d="M253 106L260 110L253 114"/>
<path class="chaud" d="M343 70L350 74L343 78"/>
<text class="texte" x="101" y="115" font-size="13" text-anchor="middle">1</text>
<text class="texte" x="213" y="115" font-size="13" text-anchor="middle">2</text>
<text class="texte" x="301" y="115" font-size="13" text-anchor="middle">3</text>
<text class="texte" x="52" y="134" font-size="13" text-anchor="middle">a</text>
<text class="texte" x="93" y="40" font-size="13" text-anchor="middle">b</text>
<text class="texte" x="146" y="134" font-size="13" text-anchor="middle">c</text>
<text class="texte" x="8" y="164" font-size="13">eau froide</text>
<path class="trait-doux" d="M14 150V118"/>
<text class="texte" x="356" y="46" font-size="13" text-anchor="end">eau chaude</text>
<path class="trait-doux" d="M340 50V66"/>
</svg><ul><li>1 : récupérateur de chaleur sur les eaux usées des douches, avec trois vannes d'arrêt a, b et c.</li><li>2 : échangeur de récupération, chauffé par l'eau du condenseur du groupe froid de la centrale thermodynamique.</li><li>3 : ballon de stockage, chauffé par le réseau de la chaufferie. Il fonctionne en semi-instantané : son volume couvre les pointes courtes, et l'échangeur prend le relais ensuite.</li></ul>`
    },
    {
      titre: 'Document 4. Le traitement de l\'air du hall en hiver',
      html: `<svg viewBox="0 0 360 236" role="img" aria-labelledby="gcs23-3t gcs23-3d">
<title id="gcs23-3t">Les deux centrales qui traitent l'air du hall</title>
<desc id="gcs23-3d">L'air repris A alimente deux centrales. En haut, la centrale thermodynamique : batterie froide, point F, batterie de réchauffage, point S2. En bas, la centrale air neuf : mélange avec l'air extérieur E, point M, deux batteries chaudes, point S1. Les deux flux se rejoignent au point S.</desc>
<path class="trait" d="M16 60V170M16 74H50M16 170H50M294 74H322V170H294M322 122H354"/>
<path class="trait" d="M39 70L46 74L39 78"/>
<path class="trait" d="M39 166L46 170L39 174"/>
<path class="trait" d="M305 70L312 74L305 78"/>
<path class="trait" d="M305 166L312 170L305 174"/>
<path class="trait" d="M345 118L352 122L345 126"/>
<circle class="point" cx="322" cy="122" r="4"/>
<rect class="trait" x="50" y="50" width="244" height="48"/>
<rect class="trait" x="50" y="146" width="244" height="48"/>
<path class="trait" d="M100 50V98M136 50V98M200 50V98M236 50V98"/>
<path class="froid" d="M100 98L136 50"/>
<path class="chaud" d="M200 98L236 50"/>
<path class="trait" d="M136 146V194M172 146V194M212 146V194M248 146V194"/>
<path class="chaud" d="M136 194L172 146M212 194L248 146"/>
<path class="trait" d="M76 222V194"/>
<path class="trait" d="M72 207L76 200L80 207"/>
<text class="texte" x="16" y="50" font-size="13" text-anchor="middle">A</text>
<text class="texte" x="168" y="79" font-size="13" text-anchor="middle">F</text>
<text class="texte" x="304" y="62" font-size="13" text-anchor="middle">S2</text>
<text class="texte" x="104" y="175" font-size="13" text-anchor="middle">M</text>
<text class="texte" x="304" y="190" font-size="13" text-anchor="middle">S1</text>
<text class="texte" x="344" y="110" font-size="13" text-anchor="middle">S</text>
<text class="texte" x="86" y="220" font-size="13">E, air extérieur</text>
<text class="texte" x="172" y="38" font-size="13" text-anchor="middle">centrale thermodynamique</text>
<text class="texte" x="172" y="136" font-size="13" text-anchor="middle">centrale air neuf</text>
<text class="texte-doux" x="270" y="79" font-size="13" text-anchor="middle">8 700</text>
<text class="texte-doux" x="271" y="175" font-size="13" text-anchor="middle">39 300</text>
<text class="texte-doux" x="196" y="18" font-size="13">débits en m³/h</text>
</svg><p>L'air extérieur E est réchauffé par une zone tampon avant d'entrer dans la centrale. La batterie froide amène l'air au point F, saturé. Les deux batteries de la centrale air neuf chauffent l'air jusqu'à 40 °C.</p><table><tr><th>Point</th><th>Température</th><th>Humidité absolue</th><th>Enthalpie</th><th>Volume massique</th></tr><tr><td>A, air repris</td><td>27 °C</td><td>15 g/kg</td><td>65,4 kJ/kg</td><td>0,871 m³/kg</td></tr><tr><td>E, air extérieur</td><td>5 °C</td><td>4,3 g/kg</td><td>15,8 kJ/kg</td><td>0,793 m³/kg</td></tr><tr><td>M, mélange</td><td>20 °C</td><td>11,5 g/kg</td><td>49,4 kJ/kg</td><td>0,846 m³/kg</td></tr><tr><td>S1</td><td>40 °C</td><td>à trouver</td><td>69,9 kJ/kg</td><td>0,904 m³/kg</td></tr><tr><td>F</td><td>9 °C</td><td>7,2 g/kg</td><td>27,2 kJ/kg</td><td>0,809 m³/kg</td></tr><tr><td>S2</td><td>20 °C</td><td>à trouver</td><td>38,4 kJ/kg</td><td>0,840 m³/kg</td></tr><tr><td>S</td><td>à trouver</td><td>à trouver</td><td></td><td></td></tr></table>`
    },
    {
      titre: 'Document 5. Le circuit d\'eau glacée',
      html: `<svg viewBox="0 0 360 240" role="img" aria-labelledby="gcs23-4t gcs23-4d">
<title id="gcs23-4t">Circuit d'eau glacée de la centrale thermodynamique</title>
<desc id="gcs23-4d">L'eau sort du groupe au point 1, passe le piquage du bipasse, entre au point 3 dans la batterie froide, sort au point 4, traverse la batterie de réchauffage, sort au point 5, se mélange à l'eau du bipasse au point 2 et retourne au groupe.</desc>
<rect class="trait" x="10" y="86" width="76" height="56"/>
<text class="texte" x="48" y="110" font-size="13" text-anchor="middle">groupe</text>
<text class="texte" x="48" y="128" font-size="13" text-anchor="middle">froid</text>
<path class="froid" d="M48 86V46H210M140 46V196"/>
<path class="chaud" d="M260 46H332V196H260M210 196H80M60 196H48V142"/>
<circle class="point" cx="140" cy="46" r="4"/>
<circle class="point" cx="140" cy="196" r="4"/>
<rect class="trait" x="210" y="28" width="50" height="36"/>
<rect class="trait" x="210" y="178" width="50" height="36"/>
<path class="froid" d="M210 64L260 28"/>
<path class="chaud" d="M210 214L260 178"/>
<circle class="trait" cx="70" cy="196" r="10"/><path class="trait" d="M75 187.3L60 196L75 204.7"/>
<path class="froid" d="M113 42L120 46L113 50"/>
<path class="froid" d="M193 42L200 46L193 50"/>
<path class="froid" d="M136 121L140 128L144 121"/>
<path class="chaud" d="M328 121L332 128L336 121"/>
<path class="chaud" d="M187 192L180 196L187 200"/>
<text class="texte" x="96" y="36" font-size="13" text-anchor="middle">1</text>
<text class="texte" x="172" y="36" font-size="13" text-anchor="middle">3</text>
<text class="texte" x="344" y="100" font-size="13" text-anchor="middle">4</text>
<text class="texte" x="172" y="186" font-size="13" text-anchor="middle">5</text>
<text class="texte" x="108" y="186" font-size="13" text-anchor="middle">2</text>
<text class="texte" x="235" y="18" font-size="13" text-anchor="middle">batterie froide</text>
<text class="texte" x="235" y="232" font-size="13" text-anchor="middle">batterie de réchauffage</text>
<text class="texte" x="148" y="112" font-size="13">bipasse</text>
</svg><ul><li>Le groupe refroidit l'eau de 12 à 7 °C, avec un débit de 12 000 L/h.</li><li>L'eau sort de la batterie froide à 21 °C.</li><li>Elle sort de la batterie de réchauffage à 17 °C.</li><li>Le bipasse a un débit fixe, réglé à la mise en service.</li><li>Puissances retenues par le bureau d'études : 100 kW pour la batterie froide, 30 kW pour la batterie de réchauffage.</li><li>Capacité thermique massique de l'eau : 4,18 kJ/(kg·K).</li></ul>`
    },
    {
      titre: 'Document 6. Gamme de groupes eau/eau',
      html: '<table><tr><th>Modèle</th><th>Puissance frigorifique, eau glacée 12 / 7 °C</th><th>EER</th><th>Puissance au condenseur, eau 30 / 35 °C</th></tr><tr><td>1</td><td>58,0 kW</td><td>4,65</td><td>70,1 kW</td></tr><tr><td>2</td><td>63,3 kW</td><td>4,57</td><td>76,6 kW</td></tr><tr><td>3</td><td>73,7 kW</td><td>4,62</td><td>89,0 kW</td></tr><tr><td>4</td><td>83,8 kW</td><td>4,58</td><td>101,4 kW</td></tr></table><p>L\'EER est le rapport de la puissance frigorifique à la puissance électrique absorbée, au point de fonctionnement indiqué.</p>'
    },
    {
      titre: 'Document 7. Régulation du soufflage',
      html: '<p>L\'air soufflé dans le hall doit être à 36 °C au point S. Un régulateur agit sur les deux vannes de la centrale air neuf.</p><ul><li>V1 règle la batterie de récupération, alimentée en eau à 35 / 30 °C par le condenseur du groupe froid.</li><li>V2 règle la batterie de complément, alimentée en eau à 80 / 60 °C par la chaufferie.</li><li>Quand la sortie du régulateur va de 0 à 50 %, V1 s\'ouvre de 0 à 100 % et V2 reste fermée.</li><li>Quand la sortie va de 50 à 100 %, V1 reste ouverte et V2 s\'ouvre de 0 à 100 %.</li></ul><p>Le régulateur est proportionnel. Sa sortie vaut 100 % à 32 °C, 50 % à 36 °C et 0 % à 40 °C.</p>'
    },
    {
      titre: 'Document 8. Les servomoteurs de V1 et V2',
      html: '<p>Alimentation 24 V. Signal de commande progressif de 0 à 10 V : l\'ouverture est proportionnelle à la tension. Le moteur entraîne la vanne dans les deux sens. Le servomoteur n\'a pas de ressort de rappel.</p>'
    },
    {
      titre: 'Document 9. Modules d\'extension de l\'automate',
      html: '<table><tr><th>Module</th><th>Entrées tout ou rien</th><th>Sorties tout ou rien</th><th>Entrées analogiques</th><th>Sorties analogiques</th></tr><tr><td>1</td><td>0</td><td>4</td><td>0</td><td>0</td></tr><tr><td>2</td><td>0</td><td>7</td><td>0</td><td>0</td></tr><tr><td>3</td><td>0</td><td>0</td><td>4</td><td>0</td></tr><tr><td>4</td><td>0</td><td>0</td><td>2</td><td>2</td></tr></table><p>L\'automate ne possède aucune entrée ni sortie libre : il faut lui ajouter un module.</p>'
    },
    {
      titre: 'Document 10. Programme de l\'automate',
      html: '<p>La sortie $x$ du régulateur, de 0 à 100 %, entre dans deux blocs de calcul, un par vanne. Chaque bloc calcule $F(x) = Ax + B$. Un limiteur ramène ensuite le résultat entre 0 et 100 % : en dessous de 0 il donne 0, au-dessus de 100 il donne 100.</p>'
    }
  ],
  parties: [
    {
      titre: 'La production et la distribution de chaleur',
      intro: 'Tu vérifies les puissances, puis tu compares les circuits.',
      questions: [
        {
          enonce: 'Vérifie que la production couvre les besoins en hiver, puis en été.',
          documents: [0],
          points: 1.25,
          correction: [
            '<strong>En hiver</strong>, besoins :',
            '$$\\begin{aligned} 180 + 304 + 10 = 494 \\\\[6pt] 494 + 455 + 18 = 967\\ \\text{kW} \\end{aligned}$$',
            'Production :',
            '$$\\begin{aligned} 650 + 2 \\times 254 = 1\\,158\\ \\text{kW} \\end{aligned}$$',
            'La production, 1 158 kW, dépasse les besoins, 967 kW.',
            '<strong>En été</strong>, besoins et production :',
            '$$\\begin{aligned} 180 + 304 = 484\\ \\text{kW} \\\\[6pt] 2 \\times 254 = 508\\ \\text{kW} \\end{aligned}$$',
            'Les deux PAC suffisent : 508 kW pour 484 kW. La chaudière peut rester à l\'arrêt.'
          ]
        },
        {
          enonce: 'Quelle température minimale l\'eau produite doit-elle avoir en hiver ? Justifie.',
          documents: [0],
          points: 0.25,
          correction: [
            '80 °C : c\'est la température de départ du circuit le plus exigeant. Les autres circuits obtiennent une température plus basse par mélange.'
          ]
        },
        {
          enonce: 'Pour chaque montage du document 2, dis si la vanne agit sur la température ou sur le débit de l\'eau dans l\'émetteur. Associe ensuite chaque montage aux radiateurs ou aux batteries des CTA.',
          documents: [0, 1],
          points: 1,
          correction: [
            '<strong>Montage 1</strong> : la vanne mélange l\'eau du départ et l\'eau du retour avant la pompe. Le débit dans l\'émetteur est constant et la température varie. C\'est le montage des radiateurs : il permet un départ à 60 °C à partir d\'une eau à 80 °C.',
            '<strong>Montage 2</strong> : l\'eau du bipasse évite l\'émetteur. La température d\'entrée reste celle du départ et le débit dans l\'émetteur varie. C\'est le montage des batteries de CTA, alimentées en 80 °C.'
          ]
        },
        {
          enonce: 'Les vannes trois voies ont toutes deux entrées et une sortie. Vérifie-le sur le montage 2 en citant les deux entrées. Comment nomme-t-on ce fonctionnement ?',
          documents: [1],
          points: 0.5,
          correction: [
            'Sur le montage 2, la vanne reçoit l\'eau sortie de l\'émetteur et l\'eau du bipasse. Elle envoie tout vers le retour.',
            'Deux entrées et une sortie : la vanne travaille en <strong>mélange</strong>, on dit aussi convergente, même si elle est posée sur le retour.'
          ]
        },
        {
          enonce: 'Sur un autre circuit, la vanne trois voies est remplacée par une vanne deux voies, avec une pompe à vitesse variable. Quel est l\'intérêt ?',
          documents: [],
          points: 0.5,
          correction: [
            'Quand le besoin baisse, la vanne deux voies se ferme et le débit de tout le circuit diminue, au lieu de passer par un bipasse.',
            'La pompe ralentit. Elle consomme beaucoup moins d\'électricité, et l\'eau revient plus froide à la production.'
          ]
        }
      ]
    },
    {
      titre: 'L\'eau chaude sanitaire',
      intro: 'Tu suis l\'eau froide jusqu\'au ballon.',
      questions: [
        {
          enonce: 'Dans quel ordre l\'eau froide rencontre-t-elle les sources de chaleur ? Pourquoi cet ordre est-il économique ?',
          documents: [2],
          points: 0.75,
          correction: [
            'Elle traverse d\'abord le récupérateur sur les eaux usées, puis l\'échangeur de récupération du groupe froid, puis le ballon chauffé par la chaufferie.',
            'Les deux premières sources sont gratuites mais tièdes : elles chauffent une eau encore froide. La chaufferie n\'apporte que le complément.'
          ]
        },
        {
          enonce: 'Donne la position des vannes a, b et c en marche normale, puis pendant le nettoyage du récupérateur 1. Les douches restent-elles alimentées ?',
          documents: [2],
          points: 0.75,
          correction: [
            '<table><tr><th>Situation</th><th>a</th><th>b</th><th>c</th></tr><tr><td>Marche normale</td><td>ouverte</td><td>fermée</td><td>ouverte</td></tr><tr><td>Nettoyage</td><td>fermée</td><td>ouverte</td><td>fermée</td></tr></table>',
            'Pendant le nettoyage, l\'eau passe par le bipasse. Les douches restent alimentées : le ballon fournit plus de chaleur pour compenser.'
          ]
        },
        {
          enonce: 'Quel est l\'avantage d\'une production semi-instantanée par rapport à une production instantanée ?',
          documents: [2],
          points: 0.5,
          correction: [
            'Les douches créent des pointes de besoin courtes. En instantané, l\'échangeur devrait fournir toute la pointe.',
            'Le ballon semi-instantané fournit une partie de la pointe avec son eau stockée. La puissance demandée à la chaufferie est plus faible et plus régulière.'
          ]
        },
        {
          enonce: 'Le réseau d\'ECS possède une boucle de retour vers le ballon, avec sa pompe. Donne deux raisons.',
          documents: [],
          points: 0.5,
          correction: [
            'Confort : l\'eau chaude circule en permanence près des douches, on ne l\'attend pas et on gaspille moins d\'eau.',
            'Santé : la boucle maintient toute l\'eau du réseau assez chaude pour limiter le développement des légionelles, qui se multiplient dans l\'eau tiède et stagnante.'
          ]
        }
      ]
    },
    {
      titre: 'Le traitement de l\'air',
      intro: 'Tu étudies les deux centrales au point de calcul d\'hiver.',
      questions: [
        {
          enonce: 'Donne l\'humidité absolue aux points S1 et S2. Justifie.',
          documents: [3],
          points: 0.5,
          correction: [
            'Une batterie chaude ne change pas l\'humidité absolue : l\'air ne gagne ni ne perd d\'eau.',
            'S1 garde l\'humidité de M : 11,5 g/kg. S2 garde l\'humidité de F : 7,2 g/kg.'
          ]
        },
        {
          enonce: 'Calcule la part d\'air neuf dans le mélange M avec les températures, puis avec les humidités absolues. Les deux résultats sont-ils cohérents ?',
          documents: [3],
          points: 0.75,
          correction: [
            'On note $x$ la part d\'air extérieur. Avec les températures :',
            '$$\\begin{aligned} x = \\dfrac{27 - 20}{27 - 5} \\\\[6pt] x = 0{,}32 \\end{aligned}$$',
            'Avec les humidités absolues :',
            '$$\\begin{aligned} x = \\dfrac{15 - 11{,}5}{15 - 4{,}3} \\\\[6pt] x = 0{,}33 \\end{aligned}$$',
            'Les deux résultats sont cohérents : la centrale prend environ un tiers d\'air neuf. Le petit écart vient des valeurs arrondies.'
          ]
        },
        {
          enonce: 'Calcule la température et l\'humidité absolue au point S. On néglige la différence de volume massique entre les deux flux.',
          documents: [3],
          points: 0.75,
          correction: [
            'Débit total : $8\\,700 + 39\\,300 = 48\\,000\\ \\text{m}^3\\text{/h}$.',
            '$$\\begin{aligned} \\theta_S &= \\dfrac{8\\,700 \\times 20 + 39\\,300 \\times 40}{48\\,000} \\\\[6pt] &= 36{,}4\\ \\text{°C} \\end{aligned}$$',
            '$$\\begin{aligned} r_S &= \\dfrac{8\\,700 \\times 7{,}2 + 39\\,300 \\times 11{,}5}{48\\,000} \\\\[6pt] &= 10{,}7\\ \\text{g/kg} \\end{aligned}$$',
            'L\'air est soufflé à environ 36 °C et 10,7 g/kg. Il est plus chaud et plus sec que le hall : il peut le chauffer et absorber l\'eau évaporée.'
          ]
        },
        {
          enonce: 'Place les points sur un diagramme de l\'air humide et trace les évolutions des deux centrales.',
          documents: [3],
          points: 0.75,
          correction: [
            `<svg viewBox="0 0 360 280" role="img" aria-labelledby="gcs23-5t gcs23-5d">
<title id="gcs23-5t">Évolutions de l'air dans les deux centrales</title>
<desc id="gcs23-5d">Le mélange M est sur le segment qui joint A et E. Le chauffage de M à S1 est horizontal. L'air de la centrale thermodynamique va de A à F, sur la saturation, puis à S2 par une horizontale. Le point S est sur le segment qui joint S2 et S1.</desc>
<path class="axe" d="M34 14V246H350"/>
<path class="pointille" d="M34 218.1L37.5 215.9L40.9 213.7L44.4 211.3L47.9 208.9L51.3 206.4L54.8 203.8L58.3 201.1L61.7 198.4L65.2 195.6L68.7 192.6L72.1 189.6L75.6 186.5L79.1 183.3L82.5 179.9L86 176.5L89.5 173L92.9 169.3L96.4 165.6L99.9 161.7L103.3 157.7L106.8 153.6L110.3 149.4L113.7 145L117.2 140.5L120.7 135.8L124.1 131.1L127.6 126.1L131.1 121.1L134.5 115.8L138 110.4L141.5 104.9L144.9 99.2L148.4 93.3L151.9 87.3L155.3 81L158.8 74.6L162.3 68L165.7 61.2L169.2 54.2L172.7 47L176.1 39.6L179.6 32"/>
<path class="axe" d="M34 246v4"/>
<text class="texte-doux" x="34" y="265" font-size="13" text-anchor="middle">0</text>
<path class="axe" d="M68.7 246v4"/>
<text class="texte-doux" x="68.7" y="265" font-size="13" text-anchor="middle">5</text>
<path class="axe" d="M103.3 246v4"/>
<text class="texte-doux" x="103.3" y="265" font-size="13" text-anchor="middle">10</text>
<path class="axe" d="M138 246v4"/>
<text class="texte-doux" x="138" y="265" font-size="13" text-anchor="middle">15</text>
<path class="axe" d="M172.7 246v4"/>
<text class="texte-doux" x="172.7" y="265" font-size="13" text-anchor="middle">20</text>
<path class="axe" d="M207.3 246v4"/>
<text class="texte-doux" x="207.3" y="265" font-size="13" text-anchor="middle">25</text>
<path class="axe" d="M242 246v4"/>
<text class="texte-doux" x="242" y="265" font-size="13" text-anchor="middle">30</text>
<path class="axe" d="M276.7 246v4"/>
<text class="texte-doux" x="276.7" y="265" font-size="13" text-anchor="middle">35</text>
<path class="axe" d="M311.3 246v4"/>
<text class="texte-doux" x="311.3" y="265" font-size="13" text-anchor="middle">40</text>
<path class="axe" d="M346 246v4"/>
<text class="texte-doux" x="346" y="265" font-size="13" text-anchor="middle">45</text>
<path class="axe" d="M34 246h-4"/>
<text class="texte-doux" x="27" y="250.5" font-size="13" text-anchor="end">2</text>
<path class="axe" d="M34 214.6h-4"/>
<text class="texte-doux" x="27" y="219.1" font-size="13" text-anchor="end">4</text>
<path class="axe" d="M34 183.1h-4"/>
<text class="texte-doux" x="27" y="187.6" font-size="13" text-anchor="end">6</text>
<path class="axe" d="M34 151.7h-4"/>
<text class="texte-doux" x="27" y="156.2" font-size="13" text-anchor="end">8</text>
<path class="axe" d="M34 120.3h-4"/>
<text class="texte-doux" x="27" y="124.8" font-size="13" text-anchor="end">10</text>
<path class="axe" d="M34 88.9h-4"/>
<text class="texte-doux" x="27" y="93.4" font-size="13" text-anchor="end">12</text>
<path class="axe" d="M34 57.4h-4"/>
<text class="texte-doux" x="27" y="61.9" font-size="13" text-anchor="end">14</text>
<path class="axe" d="M34 26h-4"/>
<text class="texte-doux" x="27" y="30.5" font-size="13" text-anchor="end">16</text>
<text class="texte-doux" x="42" y="20" font-size="13">r (g/kg air sec)</text>
<text class="texte-doux" x="350" y="240" font-size="13" text-anchor="end">θ (°C)</text>
<path class="trait-doux" d="M68.7 209.9L221.2 41.7"/>
<path class="chaud" d="M172.7 96.7L311.3 96.7"/>
<path class="froid" d="M221.2 41.7L96.4 164.3"/>
<path class="chaud" d="M96.4 164.3L172.7 164.3"/>
<path class="trait-doux" d="M172.7 164.3L311.3 96.7"/>
<circle class="point" cx="221.2" cy="41.7" r="4"/>
<text class="texte" x="233.2" y="43.7" font-size="13" text-anchor="middle">A</text>
<circle class="point" cx="68.7" cy="209.9" r="4"/>
<text class="texte" x="78.7" y="223.9" font-size="13" text-anchor="middle">E</text>
<circle class="point" cx="172.7" cy="96.7" r="4"/>
<text class="texte" x="176.7" y="114.7" font-size="13" text-anchor="middle">M</text>
<circle class="point" cx="311.3" cy="96.7" r="4"/>
<text class="texte" x="321.3" y="87.7" font-size="13" text-anchor="middle">S1</text>
<circle class="point" cx="96.4" cy="164.3" r="4"/>
<text class="texte" x="84.4" y="164.3" font-size="13" text-anchor="middle">F</text>
<circle class="point" cx="172.7" cy="164.3" r="4"/>
<text class="texte" x="186.7" y="178.3" font-size="13" text-anchor="middle">S2</text>
<circle class="point" cx="286.4" cy="109.3" r="4"/>
<text class="texte" x="288.4" y="129.3" font-size="13" text-anchor="middle">S</text>
</svg>`,
            'M est sur le segment AE. Les chauffages de M à S1 et de F à S2 sont horizontaux. De A à F, l\'air se refroidit et perd de l\'eau. S est sur le segment qui joint S2 et S1, plus près de S1, dont le débit est le plus grand.'
          ]
        },
        {
          enonce: 'Calcule la puissance totale des deux batteries chaudes de la centrale air neuf. Le débit de 39 300 m³/h est mesuré au point M.',
          documents: [3],
          points: 0.75,
          correction: [
            '$$\\begin{aligned} q_m = \\dfrac{39\\,300}{3600 \\times 0{,}846} \\\\[6pt] q_m = 12{,}9\\ \\text{kg/s} \\end{aligned}$$',
            '$$\\begin{aligned} P = q_m (h_{S1} - h_M) \\\\[6pt] P = 12{,}9 \\times (69{,}9 - 49{,}4) \\\\[6pt] P = 264\\ \\text{kW} \\end{aligned}$$',
            'Il faut environ 265 kW pour chauffer cet air.'
          ]
        },
        {
          enonce: 'Calcule la masse d\'eau que la batterie froide retire à l\'air en une heure. Le débit de 8 700 m³/h est mesuré au point A.',
          documents: [3],
          points: 0.75,
          correction: [
            '$$\\begin{aligned} q_m = \\dfrac{8\\,700}{3600 \\times 0{,}871} \\\\[6pt] q_m = 2{,}77\\ \\text{kg/s} \\end{aligned}$$',
            'Chaque kilogramme d\'air perd de l\'eau :',
            '$$\\begin{aligned} 15 - 7{,}2 = 7{,}8\\ \\text{g/kg} \\end{aligned}$$',
            '$$\\begin{aligned} m = 2{,}77 \\times 7{,}8 \\times 3600 \\\\[6pt] m = 77\\,800\\ \\text{g} \\end{aligned}$$',
            'La batterie froide retire environ 78 kg d\'eau par heure.'
          ]
        },
        {
          enonce: 'En hiver, on augmente la part d\'air neuf. Que deviennent le besoin de chauffage et le besoin de déshumidification ?',
          documents: [3],
          points: 0.25,
          correction: [
            'L\'air extérieur est plus froid : le besoin de chauffage augmente. Il est aussi plus sec, à 4,3 g/kg contre 15 g/kg : le besoin de déshumidification diminue.'
          ]
        }
      ]
    },
    {
      titre: 'L\'eau glacée et le groupe thermodynamique',
      intro: 'Le même circuit d\'eau refroidit l\'air, puis le réchauffe.',
      questions: [
        {
          enonce: 'Donne la température de l\'eau aux points 1 à 5. Déduis-en le régime d\'eau côté groupe et côté centrale.',
          documents: [4],
          points: 1,
          correction: [
            '<table><tr><th>Point</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr><tr><td>Température</td><td>7 °C</td><td>12 °C</td><td>7 °C</td><td>21 °C</td><td>17 °C</td></tr></table>',
            'Le régime est de 7 / 12 °C côté groupe et de 7 / 17 °C côté centrale.'
          ]
        },
        {
          enonce: 'Comment une eau partie à 7 °C peut-elle réchauffer l\'air ? Vérifie avec les températures d\'air 9 °C et 20 °C.',
          documents: [3, 4],
          points: 0.5,
          correction: [
            'L\'eau s\'est réchauffée dans la batterie froide, en refroidissant l\'air du hall : elle en sort à 21 °C.',
            'Elle entre ensuite dans la seconde batterie, où l\'air arrive à 9 °C et repart à 20 °C. L\'eau à 21 °C reste plus chaude que l\'air : elle peut lui céder de la chaleur. L\'écart n\'est que de 1 °C au plus près, il faut donc une batterie de grande efficacité.'
          ]
        },
        {
          enonce: 'Calcule la puissance que l\'eau glacée doit recevoir au total dans la centrale, puis le débit d\'eau nécessaire en litres par heure.',
          documents: [4],
          points: 1,
          correction: [
            'L\'eau reçoit 100 kW dans la batterie froide et en rend 30 kW dans la batterie de réchauffage.',
            '$$\\begin{aligned} P = 100 - 30 \\\\[6pt] P = 70\\ \\text{kW} \\end{aligned}$$',
            '$$\\begin{aligned} q_m = \\dfrac{70}{4{,}18 \\times (17 - 7)} \\\\[6pt] q_m = 1{,}67\\ \\text{kg/s} \\end{aligned}$$',
            'En une heure, avec 1 kg par litre :',
            '$$\\begin{aligned} 1{,}67 \\times 3600 = 6\\,012\\ \\text{L/h} \\end{aligned}$$',
            'Il faut environ 6 000 L/h.'
          ]
        },
        {
          enonce: 'Quel débit faut-il régler au bipasse ? Vérifie la température au point 2.',
          documents: [4],
          points: 0.75,
          correction: [
            '$$\\begin{aligned} 12\\,000 - 6\\,000 = 6\\,000\\ \\text{L/h} \\end{aligned}$$',
            'Au point 2 se mélangent 6 000 L/h à 17 °C et 6 000 L/h à 7 °C.',
            '$$\\begin{aligned} \\theta_2 = \\dfrac{6\\,000 \\times 17 + 6\\,000 \\times 7}{12\\,000} \\\\[6pt] \\theta_2 = 12\\ \\text{°C} \\end{aligned}$$',
            'On retrouve bien l\'entrée du groupe à 12 °C.'
          ]
        },
        {
          enonce: 'Choisis le plus petit groupe qui convient. Calcule sa puissance électrique absorbée.',
          documents: [5],
          points: 0.5,
          correction: [
            'Il faut au moins 70 kW de froid. Les modèles 1 et 2 sont trop petits. Le <strong>modèle 3</strong>, avec 73,7 kW, convient.',
            '$$\\begin{aligned} P_e = \\dfrac{73{,}7}{4{,}62} \\\\[6pt] P_e = 16{,}0\\ \\text{kW} \\end{aligned}$$',
            'Le groupe absorbe 16,0 kW électriques.'
          ]
        },
        {
          enonce: 'La centrale air neuf demande 265 kW de chauffage. Quelle puissance le condenseur du groupe choisi fournit-il ? Quelle puissance doit donner la seconde batterie ?',
          documents: [5],
          points: 0.5,
          correction: [
            'Le condenseur fournit 89 kW.',
            '$$\\begin{aligned} 265 - 89 = 176\\ \\text{kW} \\end{aligned}$$',
            'La seconde batterie, alimentée par la chaufferie, doit donner 176 kW.'
          ]
        },
        {
          enonce: 'Les effets utiles du groupe sont : 100 kW de froid, 30 kW de réchauffage et 89 kW de chauffage d\'air neuf. Calcule le rapport entre ces effets et l\'électricité absorbée. Que fait-on de la chaleur du condenseur quand l\'air neuf en demande moins ?',
          documents: [2, 5],
          points: 0.75,
          correction: [
            '$$\\begin{aligned} 100 + 30 + 89 = 219\\ \\text{kW} \\\\[6pt] \\dfrac{219}{16{,}0} = 13{,}7 \\end{aligned}$$',
            'Pour 1 kWh d\'électricité, on obtient 13,7 kWh d\'effets utiles. Ce rapport est élevé car le froid et le chaud servent en même temps, et l\'eau de la centrale sert deux fois.',
            'Quand l\'air neuf demande moins de chaleur, l\'eau du condenseur préchauffe l\'ECS par l\'échangeur 2. Elle peut aussi chauffer les bassins.'
          ]
        }
      ]
    },
    {
      titre: 'La régulation du soufflage',
      intro: 'Tu étudies la commande des vannes V1 et V2.',
      questions: [
        {
          enonce: 'Dans quel ordre l\'air doit-il traverser les deux batteries de la centrale air neuf ? Justifie avec les températures de l\'eau.',
          documents: [3, 6],
          points: 0.5,
          correction: [
            'L\'air traverse d\'abord la batterie de récupération, puis la batterie de complément.',
            'L\'eau de récupération n\'est qu\'à 35 °C : elle ne peut chauffer que de l\'air plus froid, donc l\'air du mélange, à 20 °C. L\'eau à 80 °C peut ensuite porter l\'air à 40 °C. On utilise ainsi la chaleur récupérée en premier.'
          ]
        },
        {
          enonce: 'Décris la boucle de régulation : grandeur réglée, position de la sonde, consigne, organes commandés.',
          documents: [3, 6],
          points: 0.5,
          correction: [
            '<ul><li>Grandeur réglée : la température de l\'air soufflé.</li><li>Sonde : dans la gaine de soufflage, au point S, après le mélange des deux flux.</li><li>Consigne : 36 °C.</li><li>Organes commandés : les vannes V1 et V2, par leurs servomoteurs.</li></ul>'
          ]
        },
        {
          enonce: 'Trace l\'ouverture de V1 et de V2 en fonction de la température de soufflage, de 30 à 42 °C. Quelle est la bande proportionnelle du régulateur ?',
          documents: [6],
          points: 1,
          correction: [
            `<svg viewBox="0 0 360 212" role="img" aria-labelledby="gcs23-6t gcs23-6d">
<title id="gcs23-6t">Ouverture des vannes V1 et V2</title>
<desc id="gcs23-6d">Entre 32 et 36 °C, V2 se ferme de 100 à 0 % et V1 reste à 100 %. Entre 36 et 40 °C, V1 se ferme de 100 à 0 % et V2 reste fermée.</desc>
<path class="axe" d="M50 24V170H352"/>
<path class="axe" d="M98 170v4"/>
<text class="texte-doux" x="98" y="189" font-size="13" text-anchor="middle">32</text>
<path class="axe" d="M146 170v4"/>
<text class="texte-doux" x="146" y="189" font-size="13" text-anchor="middle">34</text>
<path class="axe" d="M194 170v4"/>
<text class="texte-doux" x="194" y="189" font-size="13" text-anchor="middle">36</text>
<path class="axe" d="M242 170v4"/>
<text class="texte-doux" x="242" y="189" font-size="13" text-anchor="middle">38</text>
<path class="axe" d="M290 170v4"/>
<text class="texte-doux" x="290" y="189" font-size="13" text-anchor="middle">40</text>
<text class="texte-doux" x="44" y="54.5" font-size="13" text-anchor="end">100</text>
<text class="texte-doux" x="44" y="174" font-size="13" text-anchor="end">0</text>
<path class="pointille" d="M194 50V170"/>
<path class="trait" d="M50 50H194L290 170H340"/>
<path class="chaud" d="M50 54H98L194 170"/>
<text class="texte" x="254" y="104" font-size="13">V1</text>
<text class="texte" x="134" y="120" font-size="13" text-anchor="end">V2</text>
<text class="texte-doux" x="58" y="20" font-size="13">ouverture (%)</text>
<text class="texte-doux" x="352" y="204" font-size="13" text-anchor="end">θ soufflage (°C)</text>
</svg>`,
            'Entre 32 et 36 °C, V1 est ouverte et V2 se ferme progressivement. Entre 36 et 40 °C, V2 est fermée et V1 se ferme progressivement.',
            '$$\\begin{aligned} BP = 40 - 32 \\\\[6pt] BP = 8\\ \\text{°C} \\end{aligned}$$',
            'La sortie du régulateur passe de 100 à 0 % sur 8 °C : c\'est la bande proportionnelle.'
          ]
        },
        {
          enonce: 'Quelle tension reçoit le servomoteur de V1 pour une ouverture de 75 % ? Que fait-il quand la tension baisse ? Que devient la vanne en cas de coupure de courant ?',
          documents: [7],
          points: 0.5,
          correction: [
            '$$\\begin{aligned} U = 0{,}75 \\times 10 \\\\[6pt] U = 7{,}5\\ \\text{V} \\end{aligned}$$',
            'Quand la tension baisse, le moteur tourne dans l\'autre sens et referme la vanne jusqu\'à la nouvelle position.',
            'Sans courant, le moteur s\'arrête. Comme il n\'y a pas de ressort de rappel, la vanne reste dans sa dernière position.'
          ]
        },
        {
          enonce: 'Compte les entrées et les sorties nécessaires à cette régulation, puis choisis le module d\'extension.',
          documents: [6, 7, 8],
          points: 0.5,
          correction: [
            'Il faut une entrée analogique pour la sonde de température, et deux sorties analogiques de 0 à 10 V pour les servomoteurs.',
            'Seul le <strong>module 4</strong> possède des sorties analogiques. Avec deux entrées et deux sorties analogiques, il convient.'
          ]
        },
        {
          enonce: 'Trouve les coefficients A et B du bloc de V1, puis ceux du bloc de V2.',
          documents: [6, 9],
          points: 0.75,
          correction: [
            '<strong>V1</strong> passe de 0 à 100 % quand $x$ va de 0 à 50.',
            '$$\\begin{aligned} A = \\dfrac{100}{50} = 2 \\\\[6pt] B = 0 \\end{aligned}$$',
            'Le bloc calcule $F(x) = 2x$.',
            '<strong>V2</strong> passe de 0 à 100 % quand $x$ va de 50 à 100. La pente est la même, et $F(50) = 0$.',
            '$$\\begin{aligned} 2 \\times 50 + B = 0 \\\\[6pt] B = -100 \\end{aligned}$$',
            'Le bloc calcule $F(x) = 2x - 100$.'
          ]
        },
        {
          enonce: 'La sortie du régulateur vaut 25 %, puis 75 %. Pour chaque cas, calcule la sortie des deux blocs, l\'ouverture des deux vannes après le limiteur, et la température de soufflage mesurée.',
          documents: [6, 9],
          points: 0.75,
          correction: [
            '<table><tr><th>Sortie x</th><th>Bloc V1</th><th>V1</th><th>Bloc V2</th><th>V2</th></tr><tr><td>25 %</td><td>50</td><td>50 %</td><td>−50</td><td>0 %</td></tr><tr><td>75 %</td><td>150</td><td>100 %</td><td>50</td><td>50 %</td></tr></table>',
            'La sortie baisse de 100 % pour 8 °C, à partir de 40 °C où elle est nulle : $\\theta = 40 - 0{,}08x$.',
            '$$\\begin{aligned} x = 25 : \\theta = 38\\ \\text{°C} \\\\[6pt] x = 75 : \\theta = 34\\ \\text{°C} \\end{aligned}$$',
            'À 38 °C, V1 est à moitié ouverte et V2 fermée. À 34 °C, V1 est ouverte et V2 à moitié ouverte.'
          ]
        }
      ]
    }
  ]
});
