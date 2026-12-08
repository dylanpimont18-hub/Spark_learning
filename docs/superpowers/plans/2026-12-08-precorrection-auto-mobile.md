# Pré-correction automatique, note estimée, relecture iPhone — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Le serveur pré-corrige seul une évaluation quand toute la classe a rendu ; la liste montre une note estimée ; la correction est utilisable sur iPhone.

**Architecture:** File d'attente Firestore `devoir_file/{copieId}` (serveur seul). Un déclencheur sur `devoir_copies` y dépose les copies quand la séance est complète ; un déclencheur sur la création d'un document de file pré-corrige une copie ; une fonction planifiée toutes les 5 min fige les copies au temps écoulé et relance les documents en panne ou en pause. (Remplace Cloud Tasks du document de conception : rien à activer à la main, testable avec les émulateurs existants.)

**Tech Stack:** Cloud Functions v2 (TypeScript, Node 22, europe-west1), Firestore, vanilla JS, CSS.

**Spec:** `docs/superpowers/specs/2026-12-08-precorrection-auto-mobile-design.md`

## Global Constraints

- Jamais le mot « IA » à l'écran. Variables CSS du thème seulement. `?v=N` incrémenté sur `index.html`.
- Ne jamais écraser une fiche validée ou modifiée ; jamais deux pré-corrections simultanées d'une copie.
- Déclenchement automatique : évaluations seulement (`session.type !== 'td'`), séances portant `pre_correction_auto === true` (absent = non).
- Plafond de 300 appels/jour gardé ; quota atteint → pause, pas de fiche en erreur.
- La note estimée n'apparaît ni dans le rapport PDF, ni dans Pronote, ni dans le Suivi.
- `node scripts/devoir-emulateurs.js test` reste vert.

## Review Focus

1. Deux exécutions sur la même copie (déclencheur + bouton) : une seule paie.
2. Copie verrouillée à la fermeture : pré-corrigée avec les autres, pas avant.
3. Étudiant qui rend après le déclenchement : pré-corrigé à son rendu.
4. Quota atteint en cours de classe : copies restantes en pause, aucune `erreur_ia` due au quota.
5. Liste des copies à 402 px : aucune barre de défilement horizontale de page.

---

### Task 1: Serveur — file, déclencheurs, note estimée

**Files:** Create `functions/src/file.ts` ; modify `functions/src/correction.ts`, `session.ts`, `ia.ts`, `commun.ts`, `index.ts` ; test `scripts/test-devoir-fonctions.js` (nouvelle `suiteFile`).

**Interfaces (produites) :**
- `COL.file = 'devoir_file'` ; document `{session_id, etat: 'en_file'|'en_cours'|'en_pause'|'echec', origine: 'auto'|'manuel', message?, created_at, maj_a}`.
- `preCorrigerCopie(copieId: string, o: {sansIa?: boolean; forcer?: boolean}): Promise<Bilan>` (correction.ts) — corps actuel de `runPreCorrection` ; réserve la copie par transaction sur `devoir_copies_prive.pre_correction {etat:'en_cours', depuis}` (réservation de moins de 10 min → `{deja_en_cours: true}`), libère en fin ; écrit `correction.note_estimee`.
- `noteEstimee(copieId): Promise<number|null>` — même calcul que `validateCorrection` ; appelée aussi après `saveCorrection`.
- `preCorriger` (ia.ts) relance une erreur `resource-exhausted` au lieu d'en faire une fiche en erreur.
- `declencherSession(sessionId): Promise<number>` (file.ts) — séance auto, non TD : si toutes les copies démarrées sont rendues, ou séance `terminee`, ou fin + grâce dépassée → met en file les copies rendues sans `correction` (et les verrouillées dans les deux derniers cas).
- `mettreEnFile(copieIds, origine): Promise<number>` — crée les documents absents, pose `prive.pre_correction {etat:'en_file'}`.
- Exports : `onCopieEcrite` (onDocumentWritten `devoir_copies/{id}`, transition vers `rendue`/`rendue_auto`), `traiterFile` (onDocumentCreated `devoir_file/{id}`, secret, 540 s, `maxInstances: 2`), `balayerDevoirs` (onSchedule `every 5 minutes`), `queuePreCorrection({copie_ids})` (appelable enseignant, 200 copies max).
- `createSession` lit `pre_correction_auto === true` ; `updateSession('fermer')` et `syncSession` appellent `declencherSession`.

- [ ] Tests d'abord (`suiteFile`) : séance auto, 2 étudiants — après le 1er rendu aucune fiche ; après le 2e, fiches et `note_estimee` pour les deux (attente active ≤ 20 s) ; séance sans le champ → rien ; copie verrouillée + fermeture → pré-corrigée ; `queuePreCorrection` réservée à l'enseignant ; `queuePreCorrection` deux fois de suite → nombre d'appels au faux serveur inchangé ; `saveCorrection` met à jour `note_estimee`.
- [ ] Implémenter, `npm --prefix functions run build`, `node scripts/devoir-emulateurs.js test fonctions`.

### Task 2: Front — liste, file, interrupteur

**Files:** `js/devoir/devoirCorrection.js`, `devoirAdmin.js`, `devoirSessions.js`, `devoirStore.js`, `css/styles.css` ; tests `scripts/test-devoir-e2e.js`.

- [ ] `DevoirStore.ecouterPrives(sessionId, surDonnees, surErreur)` ; `DevoirCorrection` l'écoute (remplace `_chargerPrives` ponctuel pour la liste).
- [ ] Liste : colonnes Étudiant, Copie, Correction, Note estimée (`≈ 12,5 / 20`, classe `dc-note-estimee`), Note finale, action ; chaque `td` porte `data-label`. Colonne « À regarder » retirée. État `en_file` : « pré-correction en cours » ; `en_pause` : « en attente : plafond du jour atteint, reprise demain » ; `echec` : message.
- [ ] `_lancer(false)` et `DevoirAdmin._toutPreCorriger` : un appel `queuePreCorrection`, message « Pré-correction lancée : vous pouvez fermer cette page. » ; `_lancer(true)` inchangé.
- [ ] Création d'un devoir : case `#ds-auto` cochée par défaut, envoyée en `pre_correction_auto`.
- [ ] e2e : adapter les tests de relecture au lancement par file ; vérifier l'absence de « À regarder » et la présence de `≈`.

### Task 3: Front — iPhone

**Files:** `js/devoir/devoirCorrection.js`, `css/styles.css` ; test e2e en 402 × 874.

- [ ] ≤ 700 px : tableau des copies en cartes (`data-label`), sous-onglets `.dv-subtabs` défilants, champs à 16 px, `inputmode="decimal"`, boutons −/+ (`.dc-pas`, 44 px, `DevoirCorrection._pas(ficheId, critereId, delta)`), corrigé replié, barre fixe `.dc-barre-mobile` (Précédente · Valider · Suivante) avec `env(safe-area-inset-bottom)`.
- [ ] e2e : à 402 px, `document.documentElement.scrollWidth <= innerWidth` sur la liste et sur une copie ; la barre valide la copie.

### Task 4: Livraison

- [ ] `?v=107`, `CODEBASE_MAP.md`, spec mise à jour (approche file Firestore).
- [ ] Suite complète verte ; commit ; `firebase deploy --only functions:devoir` ; push `main` ; suivi du déploiement.
