# Rangs de l'entraînement — mise en route de janvier

> Une page pour allumer les rangs en classe. Tout est déjà codé et **éteint** : rien ne change pour les étudiants tant que vous n'avez pas fait l'étape 1.
> Préalable : branche fusionnée, fonctions déployées (`firebase deploy --only functions:devoir`) et site en ligne (cache `?v=122`).
> Règles du jeu : `docs/rang/CAHIER-DES-CHARGES-RANGS.md`.

## 1. Allumer la classe BTS1

Panneau admin → **Devoirs** → sous-onglet **TD** → **Suivi** d'un entraînement de la classe (n'importe lequel, même fermé) → onglet **Rangs** → **Allumer les rangs** → confirmer.

L'onglet Rangs n'existe que dans le suivi d'un entraînement. Si la classe n'en a encore aucun, ouvrez d'abord celui du chapitre en cours (étape 3) : la case de saison n'apparaîtra qu'une fois la classe allumée.

## 2. Importer l'historique

Juste après l'allumage, une seconde question propose **Importer l'historique** : répondez **OK**.

Les exercices d'entraînement déjà **validés** calibrent le score caché de chaque étudiant. Ils ne rapportent **aucun PS** : tout le monde démarre la saison à Fer IV. Un second import ne fait rien de plus (bouton « Importer l'historique » de l'onglet, si vous avez répondu « Annuler »). Une copie seulement pré-corrigée par l'IA, jamais validée, n'est pas importée.

## 2 bis. Sans validation, aucun PS

**Seule une note que vous avez validée compte pour le rang** (décision du 2026-12-16). La note estimée par l'IA ne rapporte rien : tant que vous n'avez pas validé la correction d'un exercice d'entraînement, l'étudiant ne gagne aucun PS pour lui.

- Après le rendu, l'étudiant lit : « Copie envoyée. Vos PS apparaîtront quand votre enseignant aura validé la correction. » Son widget affiche « N exercices attendent la validation de votre enseignant. »
- **Validez régulièrement les copies d'entraînement** (relecture, puis « Valider ») : ses PS apparaissent à sa visite suivante.
- Une copie de promotion attend aussi votre validation ; pendant ce temps, l'étudiant continue l'entraînement avec les exercices de la liste. La promotion reprend dès la validation.
- Une copie validée puis modifiée (dévalidée) garde ses PS jusqu'à la validation suivante, qui les recalcule.

## 3. Ouvrir l'entraînement du chapitre en cours, avec sa saison

Sous-onglet **TD** → **Ouvrir un entraînement** → classe BTS1 → **un seul** chapitre → laissez cochée la case **« Ouvrir la saison du chapitre NN pour cette classe »** → **Ouvrir l'entraînement**.

- L'entraînement existe déjà ? Onglet **Rangs** de son suivi → **Ouvrir la saison du chapitre NN**.
- Une seule saison ouverte à la fois par classe.
- Le réglage « Exercices attendus dans la saison » vaut par défaut le nombre d'exercices de la liste (12 au plus). Les autres réglages peuvent rester tels quels.

## 4. Vérifier la banque des promotions

Onglet **Rangs** → bloc **Banque** : nombre d'exercices du chapitre aux niveaux 2 à 5.

- Promotions vers **Or, Platine et Diamant** : exercices de **niveau 4**, pris hors de la liste d'entraînement. Visez **au moins 3** exercices de niveau 4 par chapitre (en dessous, l'onglet affiche « moins de 3 »).
- Un seul exercice de niveau 4 suffit pour jouer : il peut revenir jusqu'à 3 fois, avec d'autres valeurs.
- Aucun exercice de niveau 4 : repli sur le niveau 3 avec un seuil plus exigeant (0,75). Aucun exercice de niveau 2 à 5 : la promotion est impossible et l'étudiant lit « prévenez votre enseignant ».
- Maître : niveau 5.

## 5. Présenter les rangs en classe (2 minutes)

À dire, tel quel ou presque :

> « À partir d'aujourd'hui, l'entraînement a des rangs. Chaque exercice d'entraînement rendu, corrigé puis validé par votre enseignant vous rapporte des PS, des points Spark : ils apparaissent après cette validation, pas tout de suite. Avec les PS, vous montez de Fer IV jusqu'à Maître.
>
> Chacun ne voit que son propre rang : il n'y a aucun classement, vous montez contre les exercices, pas contre vos camarades. Tout le monde peut monter.
>
> Les rangs ne comptent pas dans vos notes. Ce qui compte, c'est de travailler un peu chaque semaine : trois exercices par semaine suffisent pour garder votre série.
>
> Pour passer en Or, en Platine ou en Diamant, il faut gagner une promotion : trois exercices plus difficiles, deux réussites pour passer. Vous la lancez quand vous voulez, et vous pouvez faire une pause entre deux exercices.
>
> Une saison dure le temps d'un chapitre. À la fin, votre emblème rejoint votre collection, et votre rang de l'année se calcule à partir de vos saisons. »

Montrez ensuite le widget en tête de la section Entraînement (code de classe BTS1, puis un nom).

## 6. À la fin du chapitre : fermer la saison, ouvrir la suivante

Onglet **Rangs** → **Fermer la saison** → confirmer. L'emblème de chaque étudiant entre dans sa collection, le rang de l'année est recalculé, un bilan sans noms s'affiche.

Puis ouvrez l'entraînement du chapitre suivant, case de saison cochée (étape 3). Une saison fermée par erreur se **rouvre** : rien n'est effacé.

## 7. Poser les pauses des vacances

Onglet **Rangs** → bloc **Raid de la semaine et pauses des séries** → dates de **Début** et de **Fin** → **Ajouter la pause**. Une pause par période de vacances (hiver, printemps), aux dates de votre zone.

Une semaine de pause ne casse pas la série des étudiants. Elle compte en revanche pour le raid de la classe, comme une semaine ordinaire : les exercices rendus pendant les vacances s'ajoutent au compteur commun. La saison n'a pas besoin d'être fermée pendant les vacances.

## 8. Tout éteindre

Onglet **Rangs** → **Éteindre les rangs** → confirmer.

Les étudiants ne voient plus rien du jeu : ni widget, ni bandeau, ni couleur. **Rien n'est effacé** : rallumer la classe rend à chacun son rang tel qu'il était à l'extinction. Les notes ne sont jamais touchées, allumé ou éteint.

Rallumer ne recalcule rien : les exercices validés pendant que la classe était éteinte ne comptent pour le rang qu'après un nouveau clic sur **Importer l'historique** (onglet **Rangs**), qui les ajoute et recalcule la classe.

Pour un seul exercice litigieux : ligne de l'étudiant dépliée dans le tableau → **Retirer du jeu** (réversible par « Remettre »). Ne retirez pas du jeu une copie de promotion au milieu d'une série : attendez que la série soit jouée (promotion gagnée ou manquée).

Un exercice validé qui manque au rang d'un étudiant (rare : enregistrement interrompu) se rattrape en validant de nouveau sa correction ou par **Importer l'historique**.
