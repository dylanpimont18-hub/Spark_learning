# Cahier des charges — Rangs de l'entraînement (« Spark Ranked »)

> Rédigé le 2026-12-15. Statut (2026-12-16) : **codé, éteint, prêt pour janvier**. Toutes les classes sont éteintes par défaut (`devoir_config/rangs`) ; mise en route : `docs/rang/MISE-EN-ROUTE.md`. Plan suivi : `docs/rang/PLAN-IMPLEMENTATION-RANGS.md`.
> Emblèmes générés : `images/devoir/emblemes/*.webp` (site, 256 px) et `docs/rang/emblemes-source/*.png` (512 px, détourés). Plaquette : `docs/rang/plaquette-emblemes.png`. Scripts de génération : `docs/rang/sources/`.

---

## 1. Objet

Ajouter à l'entraînement en continu (espace TD, séances `type: 'entrainement'`) une couche ludique inspirée des jeux à classement : divisions, points, promotions, saisons. L'esprit est **joueur contre l'environnement** : chacun monte contre le contenu, jamais contre les autres.

Objectif : faire travailler **plus et plus régulièrement** les étudiants de BTS1, avec un système **amusant, même imparfait**.

Deux choses doivent quand même être solides dès le départ :
1. le jeu ne touche jamais aux notes officielles ;
2. il ne bloque jamais un étudiant faible en bas de l'échelle.

### 1.1 Décisions prises (2026-12-15)

| Sujet | Décision |
|---|---|
| Esprit | Contre l'environnement : tout le monde peut monter |
| Paliers | Fer, Bronze, Argent, Or, Platine, Diamant (4 divisions chacun, IV → I), puis Maître |
| Points | **PS** (Points Spark). Gain affiché **arrondi à 5** + un message d'encouragement par tranche |
| Visibilité | **Chaque étudiant ne voit que son propre rang.** Aucun affichage de classe, aucun classement |
| Saisons | **Une saison par chapitre**, ouverte et fermée par l'enseignant (durée très variable) |
| Rangs | **Rang du chapitre** (repart de Fer IV à chaque saison, avec promotions) + **rang de l'année** (moyenne des meilleurs chapitres, sans promotion) |
| Anciens chapitres | Ne rapportent **aucun PS** ; ils mettent seulement à jour le score caché |
| Promotions | Sur le rang du chapitre seulement. L'étudiant les **lance lui-même**, quand il veut, partout. **Pas d'anti-triche particulier**, y compris dès Platine |
| Objectif | L'étudiant choisit la division qu'il vise ; les **accents de l'espace devoir** prennent la couleur du palier visé |
| Emblèmes | Blason métal thématisé FED, 25 images (6 paliers × 4 divisions + Maître) |
| Pilote | BTS1 |
| RGPD | Écarté : usage strictement interne |

### 1.1 bis Décisions de l'enseignant (2026-12-16)

| Question | Décision |
|---|---|
| Q1 — Niveau des promotions Or et Platine | **Niveau 4**, au-dessus de la liste d'entraînement (niveaux 1 à 3) : les exercices de promotion sont pris **hors de la liste**, qui n'est pas touchée. Banque sans niveau 4 : repli sur le niveau en dessous, seuil 0,75 |
| Q2 — Banque insuffisante | Rester au niveau 4 : **le même exercice peut revenir** jusqu'à 3 fois dans une série, avec d'autres valeurs |
| Q3 — Délai d'une copie de promotion | **Aucune limite de temps** : la copie attend sa note, posée par l'IA ou à la main par l'enseignant ; pas d'expiration automatique |
| Q4 — Ton | **Tous les textes des rangs au « vous »** (messages de ce cahier convertis au vouvoiement, sens inchangé) |
| Q5 — Note qui compte (2026-12-16) | **Seule une note validée par l'enseignant compte pour le rang.** La note estimée par l'IA ne crée ni ne modifie aucun événement ; la validation crée l'événement (ou le met à jour si la copie est revalidée avec une autre note). L'import de l'historique ne prend que les copies validées. Une copie validée puis dévalidée garde son événement avec la dernière note validée jusqu'à la validation suivante (aucun PS ne disparaît). Après le rendu, l'étudiant ne voit plus de PS : bandeau fixe « Copie envoyée. Vos PS apparaîtront quand votre enseignant aura validé la correction. » ; les gains apparaissent dans le widget à sa visite suivante. Une copie de promotion attend aussi la validation, **sans bloquer** l'entraînement (exercice de la liste en attendant). Série et quêtes restent datées par le rendu (`rendue_a`) |

### 1.2 Hors périmètre (protection de la pédagogie)

- Évaluations, DS, questions de cours et TD Revit : **aucun PS**, aucun effet sur le rang.
- Rien n'est exporté vers Pronote. Aucun rang n'entre dans le Suivi ni dans le rapport PDF.
- Le score caché n'est visible que par l'enseignant.
- Les règles des évaluations ne changent pas ; le thème coloré ne s'applique pas pendant une évaluation (voir §6.4).

---

## 2. Glossaire

| Terme | Sens |
|---|---|
| **Exercice compté** | Copie d'entraînement rendue, **validée par l'enseignant**, non vide, non annulée (Q5 : la note estimée ne compte pas) |
| **S** | Score d'un exercice entre 0 et 1 : note sur 20 ÷ 20, toujours la note validée (`correction.note_finale`, `correction.statut = 'validee'`) ; copie dévalidée : la dernière note validée, gardée dans l'événement |
| **θ** (thêta) | Score caché de l'étudiant (type Elo) : un global + un par chapitre |
| **b** | Difficulté d'un exercice sur la même échelle que θ, tenue par case « chapitre × niveau de difficulté » |
| **Index d'emblème** | 0 = Fer IV, 1 = Fer III, …, 23 = Diamant I, 24 = Maître |
| **Saison** | Période où un chapitre rapporte des PS à une classe |

---

## 3. Règles du jeu

### 3.1 Le score caché (Elo étudiant contre exercice)

Méthode classique des systèmes d'apprentissage adaptatifs (travaux de Pelánek) : l'étudiant « affronte » l'exercice.

```
Réussite attendue :          E = 1 / (1 + 10^((b − θ) / 400))
Mise à jour de l'étudiant :  θ ← θ + Kθ · (S − E)
Mise à jour de l'exercice :  b ← b − Kb · (S − E)
Vitesse d'ajustement :       Kθ = max(16, 64 / (1 + 0,1·n))    n = exercices déjà comptés pour ce θ
                             Kb = max(8,  32 / (1 + 0,05·nb))   nb = passages déjà comptés dans la case
```

- **Départ** : θ global = 1000 ; θ d'un chapitre = θ global au premier exercice du chapitre.
- **Difficulté de départ d'une case** : b = 1000 + 100·(d − 2), soit 900 (niveau 1) à 1300 (niveau 5).
- **Pourquoi des cases et pas un b par exercice** : avec 20 étudiants, un exercice n'est fait que par une poignée d'étudiants ; son b ne se stabiliserait jamais. La case `chapitre × niveau` accumule les passages des deux classes et d'une année sur l'autre.
- Chaque exercice compté met à jour : θ du chapitre (Kθ), θ global (Kθ / 2), b de la case (Kb).
- Les **exercices des anciens chapitres** et les **exercices de promotion** mettent à jour θ et b, mais ne rapportent aucun PS (voir §3.4).
- Une copie **vide** (S < 0,05 et réponse de moins de 20 caractères utiles) ne met rien à jour.

### 3.2 Paliers et divisions

| Index | Emblème | Fichier |
|---|---|---|
| 0 → 3 | Fer IV → Fer I | `fer-4.webp` … `fer-1.webp` |
| 4 → 7 | Bronze IV → I | `bronze-4.webp` … |
| 8 → 11 | Argent IV → I | `argent-…` |
| 12 → 15 | Or IV → I | `or-…` |
| 16 → 19 | Platine IV → I | `platine-…` |
| 20 → 23 | Diamant IV → I | `diamant-…` |
| 24 | Maître | `maitre.webp` |

- **100 PS par division.** Le passage d'une division à la suivante dans un même palier est **automatique**, le surplus est reporté.
- **On ne perd jamais de PS et on ne descend jamais** pendant une saison.
- En Maître, les PS continuent de s'accumuler (compteur affiché), sans nouvelle division.

### 3.3 Gain de PS par exercice compté (saison du chapitre en cours)

```
base     = arrondi(1455 / E)                   E = exercices attendus dans la saison (réglage enseignant)
gain     = base × (0,5 + S) × fDiff × fÉcart × fPlafond
fDiff    = 0,8 si b < θch − 150 (trop facile pour soi)
           1,3 si b > θch + 100 (difficile pour soi)
           1   sinon
fÉcart   = borné(1 + (θch − r(palier actuel)) / 500, 0,85, 1,2)
fPlafond = 1 pour les 4 premiers exercices comptés du jour (heure de Paris), 0,25 au-delà
```

- `r(palier)` = difficulté de référence du palier : Fer, Bronze, Argent → b(1) = 900 ; Or → b(2) = 1000 ; Platine → b(3) = 1100 ; Diamant → b(4) = 1200 ; Maître → b(5) = 1300.
- **Calibrage** : à qualité moyenne (S ≈ 0,6), E exercices rapportent environ 1600 PS. La porte de l'Or (Argent I à 100 PS, soit 1200 PS depuis Fer IV) est donc atteinte vers **les trois quarts de la saison**. Après la promotion, l'étudiant régulier monte dans l'Or. Platine et au-delà demandent plus d'exercices, une meilleure qualité et les promotions suivantes. Avec E = 12 (base 121), un exercice rapporte environ 40 à 280 PS hors plafond du jour, le plus souvent 100 à 160 : on monte d'environ une division par exercice. Dans une saison courte, **c'est voulu**.
- **Un échec sérieux rapporte quand même des PS** (S = 0 → 0,5 × base) : l'effort est payé.
- **fÉcart** reprend la mécanique des jeux classés : si le vrai niveau dépasse le rang affiché, on monte plus vite. Ses bornes (0,85 à 1,2) font qu'il ne bloque jamais personne.
- **En attente de promotion** (division I d'un palier à porte, à 100 PS) : les PS restent bloqués à 100 et l'écran affiche « Ta promo t'attend ».

**Affichage du gain.** Le gain est arrondi au multiple de 5 le plus proche (minimum 5) et accompagné d'un message selon S. Il ne révèle donc pas la note précise de la pré-correction.

| S | Message (ton jamais punitif) |
|---|---|
| ≥ 0,8 | « Excellente copie » |
| 0,6 – 0,8 | « Belle copie » |
| 0,35 – 0,6 | « Bon effort, le corrigé va t'aider » |
| < 0,35 | « Chaque essai compte : relis bien le corrigé » |

### 3.4 Promotions (rang du chapitre seulement)

Seuls **quatre paliers ont une « porte »**. On passe de Fer à Bronze et de Bronze à Argent sans promotion.

| Palier visé | Or | Platine | Diamant | Maître |
|---|---|---|---|---|
| Niveau des exercices de promotion | 2 | 3 | 4 | 5 |

- **Condition** : être en division I du palier précédent avec 100 PS.
- **Lancement** : l'étudiant clique sur « Lancer ma promo » quand il veut. **Pas de créneau en classe, pas de règle anti-triche particulière** (décision du 2026-12-15).
- **Déroulé** : au meilleur des 3. Chaque exercice de promotion est réussi si S ≥ 0,6. Deux réussites = promotion gagnée (on arrive en IV du nouveau palier, à 0 PS). Deux échecs = promotion manquée. La série s'arrête dès qu'elle est jouée : 2 exercices au minimum.
- **Promotion manquée** : retour à 75 PS. Le bouton revient après **2 exercices comptés** (réglage). Message : « Pas cette fois : encore deux exercices et tu retentes. »
- **Exercices de promotion** : tirés dans la banque, chapitre de la saison, au niveau exigé, actifs, hors papier, hors questions de cours, jamais faits par l'étudiant (`devoir_historique`). Ils sont hors de la liste figée de la séance, qui s'arrête au niveau 3.
- **Banque insuffisante** (moins de 3 exercices disponibles au niveau exigé) : on prend le niveau disponible le plus haut, avec un seuil de réussite relevé à S ≥ 0,75. Le panneau enseignant affiche, par chapitre, le nombre d'exercices de niveau 2 à 5 disponibles (§6.5).
- Une promotion commencée **reste ouverte** jusqu'à sa fin, même si la saison est fermée entre-temps : elle se termine alors sur le dernier rang, sans nouveaux PS.
- Un exercice de promotion met à jour θ et b, mais ne rapporte pas de PS.
- **Attente de validation (Q5)** : un essai rendu compte à sa validation par l'enseignant. Pendant l'attente, l'étudiant n'est **pas bloqué** : `nextTrainingExercise` lui donne un exercice de la liste ; « Continuer ma promo » (`startPromotion`) répond « Votre copie de promotion attend la validation de votre enseignant. En attendant, continuez l'entraînement. » (fiche en erreur IA, pré-correction en échec ou en pause : « Votre copie de promotion attend sa correction : prévenez votre enseignant. En attendant, continuez l'entraînement. »). La série reprend (essai suivant) dès la validation, au prochain `nextTrainingExercise` ou `startPromotion`. Un exercice de la liste commencé pendant l'attente se termine d'abord (« Terminez d'abord votre exercice en cours. »).

### 3.5 Saisons

- **Une saison = un chapitre pour une classe.** Une seule saison ouverte à la fois par classe.
- **Ouverture** : depuis l'onglet « Rangs » ou proposée automatiquement à l'ouverture d'un entraînement sur un chapitre sans saison. Réglages : exercices attendus E (par défaut le plus petit de 12 et du nombre d'exercices de la liste), plafond du jour (4), attente après une promotion manquée (2).
- **Pendant la saison** : seuls les exercices du chapitre de la saison rapportent des PS. Si une séance couvre plusieurs chapitres, les exercices des autres chapitres ne servent qu'au score caché.
- **Fermeture** (manuelle) : l'emblème final de chaque étudiant est **gardé pour toujours** dans sa collection (« Or II · Chapitre 05 »). Le rang de l'année est recalculé.
- **Réouverture** possible (erreur de manipulation) : la saison reprend où elle en était.
- Un étudiant qui ne fait aucun exercice de la saison n'a pas d'emblème pour ce chapitre. Le chapitre ne compte alors pas dans son rang de l'année.

### 3.6 Rang de l'année

```
chapitres = saisons fermées où l'étudiant a au moins 1 exercice compté
N         = plafond(2/3 × nombre de chapitres)     (au moins 1)
index     = arrondi(moyenne des N meilleurs index d'emblème de fin de saison)
```

- Ce rang n'a ni promotion ni PS. Il est affiché à côté du rang du chapitre.
- Avant la première saison fermée, on affiche : « Rang de l'année : après ton premier chapitre ».
- Un chapitre raté ne pèse pas : seuls les 2/3 meilleurs comptent.

### 3.7 Objectif et couleur

- L'étudiant choisit une **division visée** au-dessus de son rang actuel. Par défaut : la division suivante.
- Les **accents de l'espace devoir** (boutons, liens, barres, bordures) prennent la couleur du **palier visé**. Le texte et le fond restent lisibles.
- Quand l'objectif est atteint : petite célébration, puis l'interface propose un nouvel objectif.

---

## 4. Modèle de données (Firestore)

Toutes les nouvelles collections sont **réservées au serveur**. Aucune règle client : Firestore refuse par défaut. **`firestore.rules` n'est pas modifié.** C'est aussi ce qui évite de déclencher le hook post-commit qui déploie les règles en production.

Ajouter dans `COL` (`functions/src/commun.ts`) :

```ts
rang: 'devoir_rang',                   // état d'un étudiant d'une classe
rangEvenements: 'devoir_rang_evenements', // une ligne par copie d'entraînement notée
rangSaisons: 'devoir_rang_saisons',
rangCases: 'devoir_rang_cases'         // difficulté b par chapitre × niveau
```

### 4.1 `devoir_rang_evenements/{copieId}`

L'identifiant est **celui de la copie**, donc l'écriture est **idempotente** : une nouvelle note sur la même copie remplace l'événement au lieu d'en ajouter un.

```js
{
  classe_id, etudiant_id, session_id, copie_id,
  exercice_id, chapitre, difficulte,        // difficulté de banque (1 à 5)
  case_id: 'ch05_3',
  b_au_moment: 1087.4,                      // b de la case lu à la création (rejeu déterministe)
  s: 0.72,                                  // note / 20
  source: 'finale',                         // note validée (Q5) ; 'estimee' sur d'anciens événements d'avant le 2026-12-16
  vide: false,
  promo: null | { palier_vise: 'platine', essai: 1 },
  annule: false,                            // exercice retiré du jeu par l'enseignant
  rendue_a: Timestamp,                      // ordre du rejeu
  maj_a: Timestamp
}
```

### 4.2 `devoir_rang/{classeId}_{etudiantId}`

État **recalculé** par le moteur à partir des événements. On ne l'édite jamais à la main.

```js
{
  classe_id, etudiant_id,
  saison: {                                   // saison ouverte de la classe (null sinon)
    saison_id, chapitre,
    index: 13, ps: 40,                        // Or III, 40 PS
    promo: null | { palier_vise, resultats: [true, false], bloquee_restant: 0 },
    comptes_du_jour: { jour: '2026-12-15', n: 3 },
    exercices_comptes: 7
  },
  annee: { index: 11, chapitres_comptes: 3 } | null,
  emblemes: [ { saison_id, chapitre, index, fermee_a } ],   // collection permanente
  objectif: { index: 16 } | null,
  theta: { global: 1043, n: 41, chapitres: { ch05: { t: 1102, n: 9 } } },  // jamais renvoyé à l'étudiant
  derniers_gains: [ { copie_id, gain_affiche: 85, message: 'Belle copie', a: Timestamp, vu: false } ], // 10 derniers
  maj_a
}
```

### 4.3 `devoir_rang_saisons/{id}`

```js
{
  classe_id, chapitre, etat: 'ouverte' | 'fermee',
  ouverte_a, fermee_a,
  reglages: { exercices_attendus: 12, plafond_jour: 4, attente_apres_promo: 2 },
  bilan: null | { participants, repartition: { 'or-2': 3, … } }   // écrit à la fermeture
}
```

### 4.4 `devoir_rang_cases/{chapitre}_{niveau}`

```js
{ b: 1087.4, n: 23 }
```

---

## 5. Logique serveur

### 5.1 Moteur pur — `js/devoir/devoirRang.js` (nouveau)

Il suit le même schéma que `devoirEntrainement.js` : sans DOM, global `DevoirRang` + `module.exports`. Il est **copié dans `functions/vendor/`** : ajouter `'devoirRang.js'` à la liste de `functions/copier-moteur.js`.

```js
DevoirRang = {
  PALIERS, PORTES,                 // ['fer',…,'diamant'], { or: 2, platine: 3, diamant: 4, maitre: 5 }
  REGLAGES_DEFAUT,                 // { exercices_attendus: 12, plafond_jour: 4, attente_apres_promo: 2, seuil_promo: 0.6 }
  bInitial(niveau),                // 1000 + 100·(niveau − 2)
  attendu(theta, b),               // E
  kTheta(n), kCase(n),
  estVide(s, longueurReponse),
  emblemeDe(index),                // { palier: 'or', division: 2, fichier: 'or-2', libelle: 'Or II' }
  palierDe(index), refPalier(index),
  gain(etat, evt, reglages),       // { brut, affiche, message } ; affiche = arrondi à 5, minimum 5
  appliquer(etat, evt, saison, reglages),  // → { etat, effets: [{ type: 'gain'|'division'|'palier'|'promo_ouverte'|'promo_gagnee'|'promo_manquee'|'objectif_atteint', … }] }
  rejouer(evenements, saisons, objectif), // tri par rendue_a, puis appliquer ; → état complet de devoir_rang
  rangAnnee(emblemes),             // §3.6
  peutLancerPromo(etat),           // { ok, raison }
  niveauPromo(palierVise, dispo),  // niveau exigé ou repli (§3.4)
  messageDe(s)                     // §3.3
};
```

**Règle d'or : tout l'état se recalcule à partir des événements.** Un étudiant a environ 100 événements par an, donc rejouer est instantané. Corriger une note, changer un réglage ou annuler un exercice devient trivial et sans risque de désynchronisation.

### 5.2 Fonctions serveur — `functions/src/rang.ts` (nouveau)

| Fonction | Type | Rôle |
|---|---|---|
| `majRangCopie(copieId)` | interne | Appelée après `validateCorrection`. Lit la copie et sa partie privée. Si c'est une copie `type: 'entrainement'` **validée** (note finale, Q5) : crée ou met à jour l'événement (§4.1). À la **création**, lit b de la case, puis met à jour la case dans une transaction. Rejoue ensuite l'étudiant (`rejouerEtudiant`). Note retirée → événement supprimé, puis rejeu. |
| `rejouerEtudiant(classeId, etudiantId)` | interne | Lit ses événements, les saisons de la classe et son objectif, appelle `DevoirRang.rejouer`, écrit `devoir_rang` en conservant `derniers_gains[].vu`. |
| `getMyRank({classe_id, etudiant_id})` | appelable étudiant | Même contrôle d'accès que `getTrainingCorrection` (étudiant de la classe active). Renvoie la vue publique **sans θ** : saison, emblème, PS, promotion, objectif, rang de l'année, collection, gains non vus, et `en_attente` (exercices rendus pas encore validés par l'enseignant). Option `marquer_vus: true`. Pas de mode léger (le suivi du gain après le rendu est retiré, Q5). |
| `setRankGoal({classe_id, etudiant_id, index})` | appelable étudiant | Objectif strictement au-dessus du rang actuel, 24 au plus. |
| `startPromotion({session_id, etudiant_id})` | appelable étudiant | Vérifie `peutLancerPromo`, ouvre la promo (`promo.resultats = []`) et crée la **copie de l'exercice de promotion**. |
| `manageRankSeason({action, classe_id, chapitre?, saison_id?, reglages?})` | appelable enseignant | `ouvrir` (refusé si une saison est déjà ouverte pour la classe), `fermer` (rejoue toute la classe, fige les emblèmes, écrit `bilan`), `rouvrir`, `regler`. |
| `rankAdmin({action, …})` | appelable enseignant | `liste` (classe : états **avec θ**), `annuler` / `retablir` un événement (puis rejeu), `rejouer` (toute une classe), `disponibilite` (exercices de niveau 2 à 5 par chapitre). |

> **Écart accepté (C35, 2026-12-16)** : `getMyRank` et `setRankGoal` prennent `{session_id, etudiant_id}` (et non `classe_id`), avec **le même contrôle que `getTrainingCorrection`** : séance d'entraînement existante, étudiant actif de sa classe ; la classe est lue dans la séance. Un poste anonyme ne peut donc lire le rang que par une séance d'entraînement de la classe.

**Ne pas utiliser un déclencheur Firestore sur `devoir_copies_prive`** : cette collection est réécrite à chaque brouillon (`enregistrerVersion`), donc un déclencheur serait appelé des centaines de fois pour rien. On appelle plutôt `majRangCopie` **explicitement**, toujours dans un `try/catch` : une panne du jeu ne doit jamais casser une correction. Points d'appel :

| Fichier | Endroit | Pourquoi |
|---|---|---|
| `functions/src/correction.ts` | après la transaction de `validateCorrection` | Seul point d'appel : seule la note validée compte (Q5). `ecrireNoteEstimee` (pré-correction, `saveCorrection`) n'appelle plus `majRangCopie` |
| `functions/src/correction.ts` | `saveCorrection` qui remet `note_finale: null` | Aucun appel : la copie dévalidée garde son événement (dernière note validée) jusqu'à la validation suivante |
| `functions/src/notes.ts` | `deleteGrade`, `effacerCopie` | Supprimer l'événement de la copie, puis rejouer l'étudiant |
| `functions/src/notes.ts` | `deleteStudent`, `deleteClass` | Supprimer `devoir_rang` et les événements (et les saisons pour une classe) |

**Promotion : réutiliser la création de copie de `nextTrainingExercise`** (`functions/src/entrainement.ts`). Il faut extraire la partie « créer la copie d'un exercice » (`tx.create`, rang = plus haut + 1, attribution par `construireAttribution`, inscription dans `devoir_historique`) en une fonction `creerCopieExercice(tx, session, etudiantId, exercice, extra)`, appelée par `nextTrainingExercise` et `startPromotion`. Une copie de promotion porte `promo: { palier_vise, essai }` et `numero: null`. Elle suit ensuite le chemin normal : rendu, file, pré-correction, `ecrireNoteEstimee`, puis validation par l'enseignant (`validateCorrection` → `majRangCopie`).

Pendant une promotion ouverte, `nextTrainingExercise` renvoie l'exercice de promotion en cours, et l'essai suivant après chaque essai validé, tant que la série n'est pas jouée. Un essai rendu qui attend la validation ne bloque pas : `nextTrainingExercise` donne un exercice de la liste (Q5).

`functions/src/index.ts` : exporter `getMyRank, setRankGoal, startPromotion, manageRankSeason, rankAdmin`.
`js/devoir/devoirFirebase.js` : ajouter `getMyRank` à `FONCTIONS_ETUDIANT` (réveil anticipé).

### 5.3 Délai de la note

Le gain n'est **pas immédiat** : il attend la **validation par l'enseignant** (Q5), après la pré-correction par la file (`file.ts`). L'interface l'assume (§6.2) : aucun PS après le rendu, les gains apparaissent à la visite suivante. Les jours de forte activité, le plafond quotidien d'appels IA pour l'entraînement (`ia_entrainement_<jour>`, moitié du plafond global) peut mettre des copies **en pause** : les PS arrivent alors plus tard, sans rien perdre. Les promotions et un usage accru augmentent les appels ; voir le bloc « Coût de l'IA » du Suivi.

---

## 6. Interface

### 6.1 Côté étudiant — widget de rang (`js/devoir/devoirEleveRang.js`, nouveau)

Global `DevoirEleveRang`, chargé par `devoir.html` après `devoirEleveEntrainement.js`.

- **Où** : en tête de la section « Entraînement » de l'espace TD (`DevoirEleveEntrainement.htmlSection`, appelée depuis `DevoirEleveTd.ecranListe`), une fois l'étudiant identifié (code de classe + nom).
- **Contenu** :
  - emblème du chapitre (`images/devoir/emblemes/<fichier>.webp`, 96 px), « Or III · 40 PS », barre de progression vers la division suivante ;
  - rang de l'année en petit (emblème 40 px) ;
  - objectif : « Objectif : Platine IV » + bouton « Changer » (sélecteur des emblèmes au-dessus du rang actuel) ;
  - promotion : bouton « Lancer ma promo vers Platine » quand c'est possible ; pendant une promo, « Promotion : ✔ ✖ · encore 1 exercice » ;
  - « Ma collection » repliée : emblèmes des chapitres terminés.
- Pas de saison ouverte : « Pas de saison en cours », et seulement la collection et le rang de l'année.

### 6.2 Après le rendu d'un exercice

Dans `DevoirEleveEntrainement.ecranFin`, le corrigé détaillé s'affiche comme aujourd'hui. On ajoute un bandeau de rang **fixe** (Q5, 2026-12-16 ; il remplace le suivi du gain toutes les 10 s) :

- « Copie envoyée. Vos PS apparaîtront quand votre enseignant aura validé la correction. » (`DevoirEleveRang.annoncerEnvoi`), sans aucun appel au serveur ni minuteur.
- Dans le widget de la liste : « 1 exercice attend la validation de votre enseignant. » / « N exercices attendent la validation de votre enseignant. » (`vue.en_attente`).
- À la visite suivante après la validation, le widget montre chaque gain non vu avec les effets de sa copie (gain « +85 PS · Belle copie », nouvelle division, nouveau palier, promotion ouverte, gagnée ou manquée, objectif atteint, quête), puis les marque vus (`derniers_gains[].vu`).
- Copie de promotion : titre « Promotion vers Platine · essai 2/3 » au lieu de « Exercice <n> » (`libelleExercice` dans `devoirEleveEntrainement.js`, onglet dans `devoirEleve.js`).

### 6.3 Écran de promotion

Le bouton « Lancer ma promo » ouvre une confirmation : « 3 exercices de niveau 3 au maximum, 2 réussites pour passer. Tu peux faire une pause entre deux exercices. » Puis `startPromotion` et ouverture de la copie, comme `DevoirEleveEntrainement.lancer`.

### 6.4 Couleur du palier visé

- Dans `css/styles.css` : variables par palier, en clair et en sombre, contraste AA sur fond `--bg-card`. Les valeurs seront calquées sur les emblèmes.
  ```css
  :root {
    --palier-fer: …; --palier-bronze: …; --palier-argent: …; --palier-or: …;
    --palier-platine: …; --palier-diamant: …; --palier-maitre: …;
  }
  [data-theme="dark"] { /* mêmes variables, versions claires */ }
  .de-page[data-palier-vise="or"] { --primary: var(--palier-or); --on-primary: …; }
  /* … une règle par palier */
  ```
  Argent et Platine sont pâles : leur accent est une teinte **foncée** (acier, sarcelle), pas la couleur de l'emblème telle quelle.
- `DevoirEleveRang` pose `data-palier-vise` sur `body.de-page` quand l'étudiant est identifié dans l'espace TD ou dans un exercice d'entraînement. Il le **retire** pour une évaluation (`DevoirEleve._entrer`) et au retour au premier écran : une évaluation reste neutre.
- Aucune couleur écrite en dur ailleurs que dans ces variables (règle du projet).

### 6.5 Côté enseignant — onglet « Rangs » (`js/devoir/devoirRangAdmin.js`, nouveau)

Global `DevoirRangAdmin`, chargé par `index.html`. Il s'insère comme **troisième onglet** du suivi d'un entraînement (`DevoirEntrainementAdmin._choisirOnglet`), à côté de « Avancement » et « Notes ».

- **Saison** : chapitre en cours, état, réglages modifiables (E, plafond, attente), boutons « Fermer la saison » (confirmation) et « Rouvrir ».
  - À l'ouverture d'un entraînement (`DevoirEntrainementAdmin._ouvrir`), une case est cochée par défaut : « Ouvrir la saison du chapitre NN pour cette classe ».
- **Disponibilité de la banque** : pour le chapitre, nombre d'exercices de niveau 2, 3, 4 et 5, avec une alerte si moins de 3 à un niveau de promotion.
- **Tableau par étudiant** :
  - emblème et PS, promotion en cours, objectif ;
  - exercices comptés (aujourd'hui / saison), θ du chapitre, θ global ;
  - rang de l'année.
  - Ligne dépliable : les événements avec S, gain et source (estimée / validée), et un bouton « Retirer du jeu » / « Remettre » (`rankAdmin annuler/retablir`). Ce bouton ne touche pas à la note.
- **Bilan de saison fermée** : répartition des emblèmes, sans noms, pour toi.
- Bouton « Recalculer la classe » (`rankAdmin rejouer`), utile après un changement de règle.

### 6.6 Autres retouches d'interface

| Fichier | Modification |
|---|---|
| `js/devoir/devoirEntrainement.js` | `grille()` : copies de promotion (`promo` non nul) **hors des colonnes Ex. 1…N**, dans une colonne « Promo » (nombre de copies, cliquable) |
| `js/devoir/devoirEntrainementAdmin.js` | Onglet « Rangs » ; case « Ouvrir la saison » à la création ; `lignes()` compte les copies de promotion à part |
| `js/devoir/devoirCorrection.js` | Titre d'une copie de promotion : « Promotion vers <palier> · essai k » |
| `js/devoir/devoirSuivi.js` | `agreger()` : les copies de promotion restent dans le bloc « Entraînement » (aucun effet sur les moyennes, déjà hors moyenne) |

---

## 7. Fichiers — récapitulatif

**Nouveaux**
- `js/devoir/devoirRang.js` — moteur pur (copié dans `functions/vendor/`)
- `functions/src/rang.ts` — fonctions serveur
- `js/devoir/devoirEleveRang.js` — widget (gains validés, copies en attente), bandeau fixe après le rendu, objectif, promotion
- `js/devoir/devoirRangAdmin.js` — onglet « Rangs »
- `scripts/test-devoir-rang.js` — tests Node du moteur
- `images/devoir/emblemes/*.webp` — **déjà générés** (25 fichiers, 556 Ko au total)

**Modifiés**
- `functions/copier-moteur.js`, `functions/src/commun.ts` (`COL`), `functions/src/index.ts` (exports)
- `functions/src/entrainement.ts` (`creerCopieExercice`, promotion dans `nextTrainingExercise`)
- `functions/src/correction.ts` (appels `majRangCopie`)
- `functions/src/notes.ts` (nettoyage des données de rang)
- `js/devoir/devoirFirebase.js`, `devoirEleve.js`, `devoirEleveEntrainement.js`, `devoirEntrainement.js`, `devoirEntrainementAdmin.js`, `devoirCorrection.js`
- `devoir.html` (balise `devoirEleveRang.js`) et `index.html` (balise `devoirRangAdmin.js`) : **incrémenter `?v=N` sur toutes les balises locales** des deux pages
- `css/styles.css` (variables de palier, styles `.de-rang-*` et `.dv-rang-*`)
- `CODEBASE_MAP.md`, `contenu.md` (nouveaux scripts), `CLAUDE.md` (mention des tests `test-devoir-rang.js`)
- **Pas** `firestore.rules`

---

## 8. Tests

| Suite | Contenu |
|---|---|
| `node scripts/test-devoir-rang.js` (nouveau, Node pur) | `attendu`, `kTheta` ; gain (bornes de fÉcart, fDiff, plafond du jour à 4, copie vide = 0, arrondi à 5) ; passage de division avec report ; blocage à 100 PS avant une porte ; promotion gagnée en 2, gagnée en 3, manquée (75 PS + attente de 2) ; repli de niveau de promotion ; ancien chapitre = θ seul ; Maître sans division ; `rangAnnee` (2/3 meilleurs, arrondi) ; **rejeu déterministe** (même entrée = même état, ordre par `rendue_a`) ; note validée qui remplace l'estimée ; événement annulé |
| `test-devoir-fonctions` (émulateurs) : nouvelle `suiteRang` | Note estimée seule → aucun événement ; `validateCorrection` → événement `finale` + état ; dévalidation → événement inchangé ; revalidation → mise à jour ; `en_attente` = copies non validées ; promo rendue non validée → exercice de la liste, `startPromotion` en attente, validée → essai suivant ; `deleteGrade` → retrait ; `startPromotion` refusé si non éligible ; copie de promotion créée hors liste, `nextTrainingExercise` renvoie la promo en cours ; `getMyRank` sans θ, refusé pour un autre étudiant hors classe ; `manageRankSeason` (deux saisons ouvertes refusées, fermeture qui fige les emblèmes) ; `deleteStudent` / `deleteClass` sans données de rang orphelines |
| e2e : `DEVOIR_E2E_SEULE=rang` | Widget affiché après le nom ; rendu → bandeau fixe « Copie envoyée… », aucun appel à `getMyRank` ; ligne « en attente » ; validation par l'enseignant → « +… PS » à la visite suivante ; lancement d'une promo ; changement d'objectif → `data-palier-vise` posé, retiré à l'entrée d'une évaluation |

Rappel : les e2e demandent Java ; Revit occupe le port 8080 (voir les notes sur le port 8085 temporaire).

---

## 9. Plan de mise en œuvre

### Phase 1 — Version minimale (≈ 2 à 3 semaines de développement)
1. Moteur `devoirRang.js` + tests Node.
2. `rang.ts` : événements, rejeu, `getMyRank`, `manageRankSeason`, `rankAdmin` (liste, annuler, rejouer) ; appels depuis `correction.ts` et `notes.ts`.
3. Widget étudiant (emblème, PS, barre, collection) et bandeau fixe après rendu (Q5).
4. Onglet « Rangs » (saison, tableau, retrait d'un exercice).
5. Promotions (`creerCopieExercice`, `startPromotion`, écran de promo).
6. Objectif + couleur du palier.
7. Tests émulateurs + e2e, incrément `?v`, déploiement : `firebase deploy --only functions:devoir` puis hébergement.

Le **rang de l'année** n'a besoin que d'une saison fermée. Il peut arriver à la fin de la phase 1 sans retoucher les données.

### Phase 2 — Après 3 à 4 semaines d'essai
- Recalibrer `base` et E sur les données réelles (cible : régulier → Or).
- Séries de semaines actives (au moins 3 exercices dans la semaine, bonus de 10 % après 3 semaines, gel pendant les vacances).
- Quêtes de la semaine : une commune, une personnalisée sur le chapitre le plus faible (θ par chapitre), et un **raid de classe** collectif (« la classe rend 60 exercices »). Le raid montre un compteur commun, jamais de noms.
- Choix adaptatif du prochain exercice dans `nextTrainingExercise` : réussite attendue E entre 0,6 et 0,8.

### Phase 3 — Si l'essai est concluant
- Badges (maîtrise d'un chapitre, « Résilience »).
- Ouverture au BTS2, en dehors des périodes d'examen.

---

## 10. Mesurer si ça marche

Point de départ : l'historique de `devoir_copies` (entraînement) **avant** le lancement, pour la même classe BTS1, sur les 4 semaines qui précèdent. On compare ensuite les 4 semaines qui suivent.

| Indicateur | Seuil de réussite (hypothèse) |
|---|---|
| Médiane d'exercices rendus par étudiant et par semaine (la médiane, pas la moyenne) | +30 % |
| Part des étudiants actifs chaque semaine (≥ 1 exercice) | ≥ 75 % |
| **Activité du tiers le plus faible** (θ global au lancement) | Monte au moins autant que celle du tiers le plus fort, **sinon c'est un échec** |
| Part des exercices faits la veille d'un DS | En baisse |
| Copies vides ou bâclées (S < 0,05) | Stable |
| Courbe hebdomadaire | Pas de retour au niveau de départ en semaine 5 (effet de nouveauté) |
| Questionnaire anonyme en semaine 4 (plaisir, stress, règles comprises, triche perçue), 5 questions | Stress pas en hausse |

**Critères d'arrêt** : stress signalé, copies bâclées en hausse, ou plus de 30 min d'animation par semaine pour l'enseignant.

L'onglet « Rangs » peut calculer ces indicateurs directement (phase 2), à partir des événements et des copies.

---

## 11. Risques assumés et points de vigilance

- **Identité faible** : dans l'espace TD, un étudiant entre par le code de classe et en choisissant son nom. Un étudiant peut donc consulter le rang d'un autre en choisissant son nom. C'est le même modèle de confiance que les corrigés d'entraînement ; on l'accepte.
- **Promotions sans anti-triche** (décision) : les hauts paliers peuvent s'obtenir avec une aide extérieure. Conséquence acceptée : le jeu motive, il ne certifie rien. Il reste les leviers « Retirer du jeu » et la comparaison θ / notes de DS dans l'onglet « Rangs ».
- **Le gain révèle un peu la note** : l'arrondi à 5 et les messages par tranche limitent l'effet (décision).
- **Banque** : les niveaux 4 et 5 sont rares dans certains chapitres → repli du §3.4 et alerte de disponibilité.
- **Coût IA** : plus d'exercices = plus d'appels. Le plafond quotidien de l'entraînement protège la part des évaluations ; à surveiller dans le bloc « Coût de l'IA ».
- **Effet de nouveauté** : c'est le risque le mieux documenté de la ludification. Les quêtes et les saisons (phase 2) servent à le contrer, et la mesure du §10 permet de le voir.

---

## 12. Emblèmes — notes de production

Version finale régénérée le 2026-12-15 via Mammouth (`gemini-3-pro-image-preview`). Chaque image a été choisie à l'œil parmi 2 ou 3 candidats.

**Règle de lecture : la division se compte aux gemmes, toujours aux mêmes places.**

| Division | Gemmes | Bord |
|---|---|---|
| IV | 1 : en bas | lisse |
| III | 2 : à gauche et à droite | ligne gravée |
| II | 3 : en bas, à gauche, à droite | gravure et rivets |
| I | 4 : en haut, en bas, à gauche, à droite | filigrane riche et rivets |

Au sein d'un palier, la silhouette, le motif central, le métal et les couleurs ne changent pas.

**Procédé**

- **Division IV.**
  - Fer, Bronze, Argent, Or et Diamant : division IV de la première génération (Diamant : gemme du bas refaite, sertie de bleu nuit pour rester lisible).
  - Platine : refait sur fond ardoise. Ses ailes pâles se perdaient sur le fond blanc.
- **Divisions III à I.** Elles sont obtenues par retouche de la division IV (`gen_v2.py <dossier> div <palier> <div> <n>`). Le prompt fixe la place de chaque gemme et interdit tout ajout d'aile, d'anneau ou de halo.
  - Or I et Platine I : retouche de la division II retenue, qui ajoute seulement la gemme du haut (`gen_plus.py`). La retouche depuis la IV ajoutait une 5ᵉ gemme ou un anneau.
  - Diamant II et I : obtenus en chaîne, III → II → I (`edit.py`). Depuis la IV, le modèle remplaçait les cristaux bleus par du métal.
- **Maître.** Une seule image.
- **Détourage** (`finaliser_v2.py <bruts> <sortie> <plaquette>`) :
  - Croissance de région depuis le bord sur la couleur du fond, qu'il soit blanc ou ardoise. Elle s'arrête au bord du blason.
  - Or : les ouvertures entre le bouclier et l'anneau sont rendues transparentes.
  - Diamant : la légère ombre grise au sol est retirée, mais seulement dans le bas de l'image, pour ne pas toucher aux ailes.
  - Le fond blanc de l'écu d'Argent fait partie du dessin et reste opaque.
- **Livrables.**
  - `images/devoir/emblemes/*.webp` : 256 px, qualité 90, environ 550 Ko pour les 25.
  - `docs/rang/emblemes-source/*.png` : 512 px détourés.
  - `docs/rang/plaquette-emblemes.png` : la plaquette.
- **Prompts.** Le style complet et les variables par palier sont dans `docs/rang/sources/gen_v2.py` (`STYLE`, `PALIERS`, `GEMMES`, `RIM`, `EDITION`).
