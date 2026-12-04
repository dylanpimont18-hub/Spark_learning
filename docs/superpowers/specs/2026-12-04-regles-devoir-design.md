# Règles anti-triche par devoir, pré-correction groupée — conception

Date : 2026-12-04 · Statut : validée par Dylan le 2026-12-04, implémentée (plan : `docs/superpowers/plans/2026-12-04-regles-devoir.md`)

## Intention

Les étudiants ont besoin d'une note pour se mettre au travail. Dylan veut des **notes régulières** :
surtout des **TD notés** en séance (par exemple 9 h – 12 h), cours ouvert, enseignant présent, IA
tolérée côté étudiant — ce qui compte est qu'ils expliquent et détaillent. Dylan corrige **après** la
séance ; la correction lui prend du temps. Le coefficient est géré par lui, hors du site.

Pour les **évaluations** (vrais devoirs, anti-triche), il veut un panneau où chaque devoir a ses
propres règles : sortie de page, collage, copie de l'énoncé. La programmation est reportée.

## Objectifs

1. **Règles anti-triche par évaluation**, choisies à la création, modifiables pendant l'épreuve, avec
   trois modèles qui pré-remplissent tout.
2. **Les étudiants voient les règles** de leur devoir avant et pendant l'épreuve.
3. **Dupliquer** une évaluation (mêmes exercices et règles).
4. **Compteur « copies à corriger »** en tête de l'onglet Devoirs, et un bouton **« Tout
   pré-corriger »** qui lance la pré-correction de toutes les copies rendues non pré-corrigées,
   toutes séances confondues, **après confirmation** (jamais automatique).

## Non-objectifs

- Pré-correction lancée automatiquement au rendu (refusé : Dylan garde la main).
- **Programmation** (ouverture à une date/heure, fin à heure fixe, démarrage automatique) : retirée
  du périmètre par Dylan le 2026-12-04 (« oublie la programmation pour le moment »). Approche retenue
  pour plus tard : contrôle de l'heure par le serveur à chaque appel, sans tâche planifiée.
- Séances récurrentes (« chaque jeudi ») : à voir plus tard.
- Coefficient dans le site, correction pendant la séance, nouveau contenu de TD.
- Anti-triche sur les TD (ils n'en ont pas et n'en auront pas).

## Anti-objectifs

- Aucune mention de l'IA, de la correction automatique ou du coefficient dans un écran étudiant.
  Côté enseignant, les libellés existants restent.
- Une évaluation créée sans toucher aux nouveaux réglages se comporte exactement comme aujourd'hui.

## Approches envisagées

- **Règles portées par la session et recopiées sur chaque copie (retenue).** L'étudiant n'écoute que
  sa copie : il voit un changement en direct ; le serveur applique la règle de la copie.
- Règles lues sur la session à chaque événement : écartée, car l'étudiant ne lit pas la session
  (règles Firestore) et chaque événement coûterait une lecture de plus.

## Conception

### 1. Règles anti-triche par évaluation

Objet `regles` sur la session, recopié sur chaque copie (l'étudiant n'écoute que sa copie) :

| Clé | Valeurs | Défaut (= aujourd'hui) |
|---|---|---|
| `sorties` | `interdites` (remplacement puis verrouillage) · `notees` (journalisées, sans sanction ni message) · `libres` (ni signalées ni journalisées) | `interdites` |
| `delai_perte_focus_ms` | 500 – 60 000 | 2 000 |
| `quota_remplacements` | 0 – 5 | 2 |
| `collage` | `bloque` · `permis` | `bloque` |
| `copie_enonce` | `bloquee` · `permise` | `permise` |

- Les champs actuels `delai_perte_focus_ms` / `quota_remplacements` des copies restent lus ; une copie
  sans `regles` vaut les défauts (anciennes copies inchangées).
- **Serveur** (`antitriche.ts`) : `sorties: 'notees'` → `traiterRetour` journalise l'absence
  (`incident: false`, `effet: 'tolere'`), sans remplacement, verrouillage ni message ;
  `sorties: 'libres'` → `focus_perdu`/`focus_revenu` ignorés comme pour un TD ; `collage: 'permis'` →
  `paste_blocked` ignoré. Le serveur fait foi : un client modifié ne peut pas durcir ni assouplir.
- **Navigateur** (`devoirEleve.js`) : `_surFocus` ne signale rien si `libres` ; collage permis si
  `permis` (les champs MathLive suivent la même règle) ; `copie_enonce: 'bloquee'` → sur l'énoncé,
  `copy`/`cut`/menu contextuel bloqués et sélection désactivée (CSS), avec le bandeau existant. C'est
  un frein, pas un verrou (photo, retape) : le panneau le dit en une ligne.
- **Modèles** (boutons du panneau, ne font que pré-remplir) :
  - *Examen strict* : interdites, 2 s, 2 remplacements, collage bloqué, énoncé bloqué.
  - *Cours ouvert* : notées, collage bloqué, énoncé bloqué.
  - *Entraînement* : libres, collage permis, énoncé permis.
- **Pendant l'épreuve** : bloc « Règles » dans le tableau de bord, `updateSession('regles')` met à
  jour la session et toutes ses copies (lot Firestore) ; l'étudiant voit le changement en direct.
- **Tableau de bord** : avec `notees`, chaque copie affiche « N sorties, X min au total » (événements
  existants), sans incident à annuler.

### 2. Règles visibles par l'étudiant

Sur l'écran d'attente et en tête de copie, une ligne construite depuis `regles` (remplace la partie
correspondante de la consigne), par exemple : « Vous pouvez consulter votre cours. Le collage est
désactivé. » / « Ne quittez pas cette page pendant l'épreuve. » Aucune mention de l'IA.

### 3. Dupliquer une évaluation

Bouton « Dupliquer » sur chaque carte d'évaluation : ouvre le formulaire de création pré-rempli
(classe, chapitre, difficulté, exercices retenus, nombre, durée, règles).

### 4. Compteur et « Tout pré-corriger »

- En tête de l'onglet Devoirs (`devoirAdmin.js`) : « N copies à pré-corriger · M à valider »,
  calculé sur les copies rendues (`rendue`, `rendue_auto`) des séances non archivées.
- « Tout pré-corriger (N) » : confirmation (« N copies, cela peut prendre quelques minutes »), puis
  `runPreCorrection` copie par copie, séance par séance, avec avancement ; s'arrête proprement si
  l'onglet change ; une erreur sur une copie n'arrête pas les autres (résumé à la fin). Réutilise
  la logique de `DevoirCorrection._lancer`.

### Panneau « Nouveau devoir » (évaluation)

```
Classe · chapitre · difficulté · nb d'exercices                    (inchangé)
Temps imparti [60] min                                             (inchangé)
── Règles ──   [Examen strict] [Cours ouvert] [Entraînement]
Sortie de la page  (•) interdite  ( ) tolérée, mais notée  ( ) libre
   délai toléré [2] s · remplacements possibles [2]
Collage dans la copie        [x] bloqué
Copie du texte de l'énoncé   [x] bloquée   (frein, pas un verrou)
```
Les TD ne changent pas.

### Tests
- Fonctions (`scripts/test-devoir-*.js`, e2e sur émulateurs) : chaque valeur de `sorties` et `collage` côté serveur ; modification des règles en cours ;
  non-régression d'un devoir sans nouveaux réglages.

## Laissé au constructeur
- Libellés exacts et mise en page (charte `docs/charte-graphique.md`, styles `.dv-*`).
- Incrément du numéro de cache, `CODEBASE_MAP.md`, déploiement (commit + push sur `main`, suivi).
