# Correction sur téléphone et barème « papier » — conception

Date : 2026-12-18 · Statut : à valider par Dylan · Rien n'est codé.

## 1. Intention

Dylan corrige surtout sur son iPhone 17, dans les transports en commun (une main, debout, réseau qui coupe). La page de relecture actuelle (`js/devoir/devoirCorrection.js`, mode ≤ 700 px) est « visuellement trop lourde » : pour un calcul, 5 critères avec champ de points, attendu, proposition, justification, passage cité, puis écarts au corrigé, démarche en 5 étapes, erreurs, commentaire, axes, remarque, case, bouton — un dossier en compte 17.

Trois constats de Dylan fondent la refonte :

- **Le rôle de l'IA** est de comprendre ce que l'étudiant a voulu dire et de le comparer à la réponse attendue. Ce n'est ni de rédiger un retour, ni d'analyser la démarche.
- **Les points sont trop complexes** : critères notés sur 100 (40/20/15/25, 35/15/15/25 + 10, dossiers à 36/18/14/22…).
- **Les étudiants ne lisent pas les commentaires.** Le retour écrit disparaît ; la copie corrigée est rendue sur papier.

Effet attendu en plus : une facture IA nettement plus basse. Le 18/12, 81 % du coût d'un devoir (2,45 $ pour 8 copies) venait du texte produit par le modèle, réflexion cachée comprise. Retirer commentaire, axes, écarts, étapes, erreurs et réduire la justification diminue ce texte.

## 2. Buts, non-buts, anti-buts

**Buts**
- Corriger une copie au pouce, sur iPhone, en quelques gestes par exercice, même sans réseau.
- Un barème que Dylan lit d'un coup d'œil, en points ronds, comme un DS papier.
- Une IA qui dit, critère par critère, « il a voulu dire … » face à « attendu … », et pré-règle un sélecteur.
- Un PDF par élève, à imprimer et rendre en classe.
- Moins cher : sortie IA allégée, et option « économique » (traitement groupé, −50 %).

**Non-buts**
- Les TD (Revit, notation automatique, « Mes corrections ») ne changent pas.
- Le corrigé détaillé de l'entraînement, vu par l'étudiant après chaque exercice, ne change pas.
- Pas de changement du modèle d'IA (Sonnet 5.5).
- Pas d'application native : page web dans Safari.

**Anti-buts (échec même si « ça marche »)**
- Une copie ou une réponse d'élève modifiée ou perdue, par la conversion ou autrement.
- Une correction faite sans réseau perdue en silence.
- Une copie validée sans que Dylan l'ait ouverte.
- La page enseignant qui mentionne « IA » (règle existante, vérifiée par l'e2e de relecture).
- Une note moins juste qu'aujourd'hui : l'allègement ne doit pas dégrader la lecture de la copie (voir §9, essai de comparaison).

## 3. Contraintes

- Stack existante : front vanilla JS sans build (`js/devoir/`, `devoir.html`), Cloud Functions TypeScript (`functions/src/`, codebase `devoir`), moteurs purs copiés dans `functions/vendor/`.
- Le barème est **figé dans chaque copie au tirage** (partie privée `devoir_copies_prive`) : le nouveau barème vaut pour les copies tirées après la mise en ligne ; les anciennes passent par la conversion (§6.6).
- Les consignes personnalisées de Dylan (`devoir_config/consignes_correction.evaluation`) **remplacent** le prompt système d'origine et décrivent les champs de sortie : elles doivent être réécrites en même temps que le schéma (§6.2), avec historique, et le texte relu par Dylan.
- Cache-busting `?v=N` sur toutes les balises locales de `index.html` et `devoir.html`. La branche non fusionnée `feat/rangs-validation` réserve v127 : la mise en ligne de ce projet prend la version libre au moment de la fusion, et l'autre branche s'aligne.
- Toute suppression définitive côté enseignant : taper « supprimer [nom] » (règle existante).
- Sauvegarde complète en prod avant toute conversion (`C:\Users\Dylan\Documents\Spark-sauvegardes-devoirs\`).

## 4. Approches envisagées

1. **Quatre étapes, barème d'abord** — chaque morceau mis en ligne seul. Proposée.
2. **Page téléphone d'abord** — confort immédiat, mais page construite sur les points sur 100 puis reprise : travail en double.
3. **Tout d'un coup** — une seule mise en ligne. **Choisie par Dylan.**

Conséquence : le travail se fait sur une branche, par morceaux testés, mais une seule fusion sur `main` et un seul déploiement (fonctions + hébergement + consignes + conversion), dans cet ordre au moment de la bascule : sauvegarde → fonctions → consignes → conversion → hébergement.

## 5. Décisions de Dylan (2026-12-18)

### 5.1 Barème « papier »
| Type | Points | Critères |
|---|---|---|
| Calcul | **5** | Formule littérale 2 · Application numérique 1 · Résultat 1 · Unités 1 |
| Question rédigée (hors cours) | **1 par élément attendu** | Paliers Tout / ¾ / ½ / 0 |
| Questions de cours | **3 × 1** | Paliers Tout / ¾ / ½ / 0 |
| Dossier type examen | **plafonné à 6** | ses calculs (5 chacun) + Choix des données 1, ramenés sur 6 |

- Calcul et éléments de calcul : sélecteur **Oui / Partielle / Non** ; **Partielle = toujours la moitié** du critère.
- **Choix des données** : noté **seulement dans les dossiers** (1 pt), plus dans les calculs courts.
- Le devoir = **somme des points de ses exercices, ramenée sur 20** à la fin (fin de la pondération fixe « cours = 4/20 » de `noteSur20Ponderee`).
- Exemple : Ex.1 4/5 · Ex.2 5/5 · Dossier 4,5/6 · Cours 2,25/3 → 15,75/19 → 16,6/20.

### 5.2 Rôle de l'IA et ce qu'elle produit
- Par critère : **« Il a voulu dire : … »** (une ligne) face à **« Attendu : … »** (le corrigé), le **statut** qui pré-règle le sélecteur, une **justification d'une ligne** (repliée), le drapeau **incertain**.
- **Les points ne sont plus proposés par l'IA** : le serveur les calcule à partir du statut et du barème (Oui = tout, Partielle = moitié, Non/absent = 0 ; paliers pour les éléments).
- **Supprimés** de la sortie : commentaire pour l'étudiant, axes de progression, écarts avec le corrigé, démarche en 5 étapes, erreurs relevées, remarque pour l'enseignant.

### 5.3 Page de correction sur téléphone
- **Nouvelle page sur téléphone seulement** ; l'ordinateur garde la page actuelle, adaptée au nouveau barème et sans les blocs supprimés.
- **Copie par copie**, tous les exercices **en défilement continu** ; un **dossier d'un bloc**.
- Par exercice : **réponse de l'élève en haut** (équations longues **coupées à la ligne aux signes =**), puis les critères.
- Par critère : libellé + points, « Il a voulu dire » / « Attendu », sélecteur pré-réglé, « pourquoi » replié (justification).
- **Critères à voir d'abord** (incertains, partiels) ouverts ; critères sûrs repliés sur une ligne (✓ Formule ✓ A.N. …), dépliables.
- **Chaque toucher enregistré sur le téléphone**, envoyé dès que le réseau revient.
- **Écran récap en fin de copie** : note sur 20, note de chaque exercice, critères changés ; « Valider et copie suivante » sous le pouce. La validation attend le réseau si besoin.
- **Jamais de validation sans ouvrir la copie** (pas de « valider les copies sans doute » pour les évaluations).
- **Apparence** : suit le réglage clair/sombre de l'iPhone.

```
EL HAMRI · copie 3/8
─────────────────────────────
Exercice 1 — Déperditions    4 / 5
Φ = U × S × ΔT
  = 0,35 × 42 × 26
  = 382
⚠ Unités                     1 pt
  Il a voulu dire : 382, sans unité
  Attendu : W/(m²·K), m², K → W
  [ Oui ][Partielle][●Non ]
  ▸ pourquoi
── sûrs (3) ▸ ✓ Formule ✓ A.N. ✓ Résultat
Exercice 2 — …
```

### 5.4 Retour aux étudiants
- **Supprimés** : commentaire, axes de progression, rapport PDF (`DevoirRapport`, qui reprenait la correction détaillée).
- **L'élève ne voit rien de ses évaluations sur le site.**
- **Remplacé par un PDF par élève**, à imprimer et rendre : sujet (avec ses valeurs tirées), ses réponses, sa note sur 20, les critères en ✓ / ½ / ✗ avec leurs points, et le corrigé de chaque exercice.

### 5.5 Autres
- **Export Pronote retiré** (onglet Suivi).
- **Pré-correction « rapide » ou « économique »**, case au choix par devoir au lancement : économique = traitement groupé de l'API (−50 %, prêt en général en moins d'une heure, au pire le lendemain).
- **Périmètre : évaluations + entraînement.** TD exclus.
- **Anciens devoirs convertis** au nouveau barème, en conservant intacts le devoir et les réponses des élèves. Le devoir FED2 « Acoustique appliquée » (séance `izOCwSZS9vL5hWoOnvSc`, 8 copies, non validé) sera **repassé** par l'IA avec les nouvelles consignes après la mise en ligne.

## 6. Le comment, tel que décidé ou proposé

### 6.1 Barème au tirage (`js/devoir/devoirEngine.js`, copie vendor)
- Nouvelles parts : calcul `{ methode: 2, calcul: 1, resultat: 1, unite: 1 }` en points (plus de pourcentages) ; éléments à 1 pt ; cours à 1 pt par question ; dossier : critères en points ronds + `donnees: 1`, et un champ de plafond `note_max_affichee: 6` (ou équivalent) appliqué au total de l'attribution.
- Exercices à barème propre (lecture de diagramme…) : leur barème est ramené sur 5 en demi-points, au prorata. *Proposé — à confirmer pendant la construction sur les lots réels.*
- Exercice mixte (calcul + conclusion rédigée) : calcul 5 + 1 pt par élément de la conclusion, paliers. *Proposé.*
- Les copies tirées avant gardent leur ancien barème jusqu'à la conversion ; la correction accepte les deux formes pendant la transition (comme pour l'ajout du critère « données » le 16/12).

### 6.2 IA (`functions/src/ia.ts`)
- Nouveau schéma de sortie par critère : `critere_id`, `statut` (calcul : `valide` / `partiel` / `invalide` / `absent` ; élément : palier `tout` / `trois_quarts` / `moitie` / `zero`), `a_voulu_dire` (une ligne), `justification` (une phrase courte), `incertain`. Au niveau de l'exercice : `confiance`, `alertes`. Tout le reste est retiré.
- `extrait_reponse` : retiré par défaut pour réduire la sortie ; le builder le garde seulement si le contrôle anti-invention des citations (`_ecartCitation`) en a besoin pour rester sûr, et le dit.
- Points calculés côté serveur (`finaleDepuis` ou équivalent) depuis le statut et le barème figé de la copie.
- Prompt d'origine réécrit (règles de points retirées ou simplifiées ; règle 1 « lecture la plus favorable », règle des unités « où qu'elle soit » et paliers du cours conservées) ; `CONSIGNE_TON`, `CONSIGNE_DONNEES` (hors dossiers), règles 14 et 17 retirées. Nouvelle `VERSION_PROMPT`.
- Consignes personnalisées de Dylan en Firestore réécrites en cohérence (script admin avec historique, comme le 18/12) ; texte montré à Dylan avant enregistrement.
- Option économique : Message Batches API. Envoi groupé au lieu d'un appel par fiche, suivi par le balayage existant (`balayerDevoirs`, toutes les 5 min). Coût enregistré au demi-tarif (`coutEstime` connaît le mode).

### 6.3 Page téléphone (nouveau fichier, ex. `js/devoir/devoirCorrectionMobile.js`)
- Ouverte à la place de la page actuelle sur un écran étroit tactile ; lien « version ordinateur » pour basculer.
- Enregistrement local : même principe éprouvé que les brouillons des étudiants (`devoirEleve.js`, `CLE_BROUILLON`, reprise sur l'événement `online`) : chaque changement est écrit dans le stockage du téléphone avec un horodatage, puis envoyé (`saveCorrection`) ; indicateur « Enregistré sur le téléphone » / « Envoyé » / « Hors connexion ». Validation (`validateCorrection`) mise en attente de la même façon.
- Navigation : défilement continu ; barre fixe en bas (copie précédente · récap/valider · copie suivante).
- Thème sombre par `prefers-color-scheme`, avec les variables CSS existantes (aucune couleur en dur).

### 6.4 Page ordinateur (`devoirCorrection.js`)
- Garde sa disposition ; critères en points ronds avec sélecteur Oui/Partielle/Non (ou paliers) à la place du champ −/+ ; « Il a voulu dire / Attendu » ; blocs supprimés retirés (écarts, démarche, erreurs, commentaire, axes, remarque).
- Bouton « Relancer avec les consignes actuelles » conservé.
- Bouton « Télécharger le rapport (PDF) » remplacé par les PDF par élève (§6.5).

### 6.5 PDF par élève
- Généré dans le navigateur comme `DevoirRapport` aujourd'hui (page HTML imprimable, charte des cours BTS FED), une copie validée = un document ; bouton sur chaque copie dans la liste et sur l'écran récap. Sur iPhone : impression → « Enregistrer en PDF ».
- Contenu : en-tête (nom, classe, devoir, date, note sur 20), puis par exercice : énoncé avec les valeurs de l'élève, sa réponse (équations rendues), critères ✓ / ½ / ✗ et points, corrigé.

### 6.6 Conversion des anciens devoirs (évaluations + entraînement)
- Script admin, exécuté une fois à la bascule, après sauvegarde complète.
- Ne touche **jamais** `devoir_copies` (réponses) ni l'énoncé ; réécrit seulement le barème figé de la partie privée et les fiches de correction (`devoir_corrections`), en gardant l'ancienne version dans la fiche (comme `ia_precedentes`).
- Correspondance : statut de chaque critère déduit de la proportion obtenue (tout → Oui, 0 → Non, entre → Partielle ; éléments : palier le plus proche parmi 0, ½, ¾, 1) ; critère « données » des calculs courts retiré.
- Notes sur 20 recalculées, y compris pour les copies validées (Dylan l'a accepté). Un rapport de conversion liste chaque copie avec l'ancienne et la nouvelle note.
- FED2 « Acoustique appliquée » : après conversion, repassé par l'IA (relance forcée) avec les nouvelles consignes.

### 6.7 Retraits
- Export Pronote (`devoirSuivi.js` : `notePronote`, `textePronote`, `csvPronote` et leur interface).
- `DevoirRapport` (rapport enseignant détaillé) remplacé par les PDF par élève.
- Champs commentaire/axes dans `saveCorrection` (anciens champs ignorés à la lecture, pas effacés des anciennes fiches).

## 7. Laissé au builder
- Découpage des fichiers et noms des fonctions ; structure exacte du schéma (dans le cadre de §6.2).
- Détection « téléphone » (largeur + pointeur grossier) et emplacement du lien de bascule.
- Résolution d'un conflit si la même fiche est modifiée hors ligne sur le téléphone et en ligne sur l'ordinateur (proposé : la plus récente gagne, et un bandeau signale la fiche concernée).
- Arrondi des points d'un dossier ramené sur 6 (proposé : au quart de point, affiché « 15,5 / 21 → 4,4 / 6 »).
- Tests : moteurs purs (`scripts/test-devoir-*.js`), émulateurs (`node scripts/devoir-emulateurs.js test fonctions`, e2e de relecture adapté, dont « pas de mention IA ») ; un test e2e de la page téléphone en viewport iPhone avec coupure réseau simulée.

## 8. Risques
- **Rangs de l'entraînement** (branche `feat/rangs-validation`, non fusionnée, et module `devoirRang.js`) : ils lisent la réussite d'une copie d'entraînement. Le passage aux points ronds change cette réussite ; à vérifier avant la fusion.
- **Retour « Choix des données » de l'entraînement** (`DevoirEntrainement.avisDonnees`) : il s'appuie sur le critère « données » qui disparaît des calculs courts.
- **Qualité** : moins de texte produit peut aussi vouloir dire moins de réflexion utile. Garde-fou : §9.
- **Une seule mise en ligne** : plus de surface touchée à la fois ; la bascule suit l'ordre du §4 et la sauvegarde la précède.

## 9. Validation avant mise en ligne
- Tous les tests existants verts, plus les nouveaux.
- Dylan a demandé que tout soit mis en ligne d'un coup (« Fais tout, je te fais confiance ») : l'essai sur iPhone se fait après la mise en ligne.
- Essai de comparaison : fait en vrai sur le FED2 du 18/12 (non validé, invisible des élèves) après la mise en ligne : sa relance au nouveau barème est comparée aux choix convertis de l'ancienne correction (`finale_avant_papier`), avec le coût par copie ; rapport à Dylan.

## 10. Décisions prises après relecture (calls de Claude, Dylan ayant délégué)
1. **Hors connexion = survivre à une coupure**, pas rouvrir la page sans réseau. À l'ouverture d'une copie, toutes les copies et fiches du devoir sont déjà chargées (écoute existante) ; chaque choix est gardé dans le stockage du téléphone et envoyé au retour du réseau. Pas de service worker (chantier neuf, hors périmètre) : si Safari recharge l'onglet sans réseau, la page ne s'ouvre pas, mais aucun choix n'est perdu (il repart au prochain chargement).
2. **Questions de cours : un critère par question** (1 pt, paliers) ; les éléments attendus deviennent le texte « Attendu » de la question.
3. **Surligneur hors dossiers** : il reste un outil de l'étudiant, non noté ; la phrase « compte dans la note » ne s'affiche que pour les dossiers (`surlignage_note`). Le panneau « Voir » du suivi en direct garde les surlignages. **En entraînement, l'encadré « Choix des données »** du retour disparaît avec le critère (conséquence du choix « données notées en dossier seulement ») ; le corrigé détaillé, lui, ne change pas.
4. **Entraînement** : la page téléphone ouvre aussi ses copies (même navigation copie par copie, dans l'ordre des groupes par étudiant) ; le récap d'une copie d'entraînement montre la note de son exercice et sa note sur 20. L'option économique ne vaut que pour les évaluations (l'entraînement reste immédiat).
5. **Rangs** : seuils inchangés (allumés pour la Classe TEST seulement) ; la branche `feat/rangs-validation` sera rebasée après ce projet et prendra la version de cache suivante (v128).
