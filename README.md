# Spark Learning

Site de révision en génie climatique, physique-chimie et mathématiques pour le BTS : cours, quiz, exercices, problèmes et sujets d'entraînement corrigés. Accès gratuit, sans compte. Les anciens cours du collège et du lycée sont conservés dans [`archives/`](archives/) et restaurables (`node scripts/restaurer-module.js <id>`).

## Stack

SPA en **Vanilla JS** : aucun bundler, aucune dépendance npm pour faire tourner le site. Seuls les outils ont un `package.json` : à la racine, les tests et le pré-rendu SEO (`npm ci`) ; dans `functions/`, les Cloud Functions du module devoir (Node.js + TypeScript). Tout le chargement des scripts est déclaré dans [`index.html`](index.html), dans un ordre précis (Firebase → auth → index du catalogue → vues → moteurs → composants → app). Voir [`CLAUDE.md`](CLAUDE.md) pour les règles d'architecture détaillées.

## Lancer le projet en local

Servir le dossier comme un site statique (ex. `npx serve .` ou toute extension "Live Server"). Pas de build à lancer.

⚠️ En local, Firebase se connecte aux vrais services (pas de mock) — éviter les tests automatisés en navigateur headless contre ces services : ils écriraient dans Firestore de production et appelleraient les Cloud Functions réelles (le module devoir les réveille dès l'ouverture de /devoirs). Pour tester le module devoir, utiliser les émulateurs : `node scripts/devoir-emulateurs.js test`.

## Déploiement

Hébergé sur Firebase Hosting (`sparklearning.fr`, projet `spark-learning-7d96b`) : chaque push sur `main` déploie via l'action GitHub [`firebase-hosting-merge.yml`](.github/workflows/firebase-hosting-merge.yml) (tests purs `node scripts/test-purs.js` — un échec bloque la mise en ligne —, sitemap, déploiement, pré-rendu SEO).

- **Cloud Functions** (module devoir) : jamais par la CI. Lancer `node scripts/deployer-fonctions.js` (refuse une autre branche que `main`, un arbre modifié ou un `main` différent d'`origin/main`, puis compile, teste et déploie). Avant tout changement de comportement : `node scripts/devoir-emulateurs.js test`.
- **Règles Firestore / Storage** : déployées par le hook local `.git/hooks/post-commit` à chaque commit sur `main` qui les modifie. Sa version suivie est [`scripts/hooks/post-commit`](scripts/hooks/post-commit) ; après un nouveau clone : `cp scripts/hooks/post-commit .git/hooks/post-commit`.
- **Base Firestore** : sauvegarde quotidienne conservée 14 jours, restauration à la minute près sur 7 jours (PITR) et protection contre la suppression, réglées le 31/12/2026 (`firebase firestore:backups:schedules:list`, `firebase firestore:databases:get`).

Un déploiement qui touche `js/` ou `css/styles.css` doit incrémenter le suffixe `?v=N` sur toutes les balises `<script>`/`<link>` locales de `index.html` et de `devoir.html` (cache-busting, voir `CLAUDE.md`).

## Ajouter un TD BTS FED / remplacer une vidéo

La page [`/bts-fed`](https://sparklearning.fr/bts-fed) (TD Revit / ArchiWIZARD du projet L'Escale) est entièrement produite par un script, à partir du dossier d'enseignement voisin (`Desktop\Enseignement\BTS FED`) :

```
node scripts/build-bts-fed.js
git add media/bts-fed js/data/bts-fed.js
git commit -m "BTS FED : <ce qui change>"
git push
```

- Le script copie dans `media/bts-fed/` les vidéos (`Banque-Revit\TD-Escale\<id>\<id>.mp4`), les énoncés et corrigés (`projets\td-revit\TD{n}-*-etudiant.pdf` / `-corrige.pdf`) et les maquettes de départ (`TD{n}_depart.rvt`), puis réécrit `js/data/bts-fed.js`. Il ne recopie que ce qui a changé et signale les fichiers publiés dont la source a disparu.
- **Vidéo avec voix prête** : la déposer sous `<id>-AVEC-VOIX.mp4` dans le dossier de la vidéo, puis relancer la commande. Elle remplace la version muette sous le même nom public ; le bandeau « Vidéos sans voix » disparaît de lui-même quand plus aucune vidéo du TD n'est muette (niveau sonore mesuré par ffmpeg).
- **Nouveau TD** : ajouter son numéro à `TD_NUMBERS` en tête du script ; dossiers `TD{n}-NN-...` et PDF sont détectés seuls, le sitemap suit.
- Outils requis dans le PATH : `ffprobe`, `ffmpeg`, `pdftotext`. Aucun fichier au-delà de 50 Mio (limite GitHub ; pas de Git LFS, que Firebase ne sait pas lire).
- **Ouvrir ou fermer la page au public** : panneau admin (`/connexion`), rubrique Paramètres, case « Page Génie climatique (/bts-fed) ouverte au public », puis Enregistrer. Effet immédiat, sans déploiement. Fermée par défaut : tant que la case n'a jamais été cochée, les étudiants voient « Page en maintenance » ; un admin connecté voit toujours la page, avec un bandeau.
- **Réglages** dans [`scripts/bts-fed.config.json`](scripts/bts-fed.config.json), puis relancer le script :
  - `presentation` : dossier vidéo du film de présentation, affiché en tête du sommaire ;
  - `fichiersComplementaires` : fichiers à télécharger en plus de la maquette (ex. TD4 : `Normes_CVC.rvt` et les familles `TD_*.rfa`), chemins relatifs au dossier `BTS FED` ;
  - `disponibleLe` : date de mise en ligne du corrigé, des vidéos et des valeurs de contrôle, par TD, ex. `{ "td3": "2026-12-04" }`. Avant la date, la page n'affiche que l'énoncé et la maquette. Le dépôt GitHub étant **public**, les fichiers y restent téléchargeables : la date masque, elle ne protège pas ;
  - `modulesLies` : modules S8 du catalogue proposés en « Revoir les notions » (identifiants `fed-bts-…`).
- **Statistiques** (Google Analytics, visiteurs ayant accepté les cookies) : événements `video_start`, `video_complete` (90 % regardés), `bts_download`, `bts_print_memo`, avec `video_id` / `td` / `file_name`. Dans GA4 : Rapports › Engagement › Événements.
- Dossier source ailleurs : `--source "chemin\BTS FED"`. Simulation sans copie : `--dry-run`.

## Où trouver quoi

| Fichier | Rôle |
|---|---|
| [`CODEBASE_MAP.md`](CODEBASE_MAP.md) | Index de navigation fichier par fichier (fonctions clés, rôle) |
| [`contenu.md`](contenu.md) | Carte architecturale de haut niveau |
| [`docs/programmes-*.md`](docs/) | Programmes scolaires suivis pour la génération de modules |
| [`docs/evaluation/`](docs/evaluation/), [`docs/superpowers/`](docs/superpowers/) | Cahier des charges et specs du module devoir |
| [`docs/audits/`](docs/audits/) | Audits datés (les anciens plans et backlogs restent dans l'historique git) |
| [`.claude/rules/dev-guidelines.md`](.claude/rules/dev-guidelines.md) | Directives de développement complémentaires |
