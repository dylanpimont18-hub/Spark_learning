// Cloud Functions du module devoir en classe (docs/evaluation/CAHIER-DES-CHARGES.md §11).
// Fonctions appelables (onCall) en europe-west1, plus la file de pré-correction (file.ts) :
// deux déclencheurs Firestore et un passage planifié.
export { createSession, updateSession, syncSession, releaseName, listOpenClasses, leaveWaiting, joinSession, saveDraft, submitCopy } from './session';
export { logEvent, replaceAssignment, cancelIncident, unlockCopy } from './antitriche';
export { runPreCorrection, saveCorrection, validateCorrection } from './correction';
export { onCopieEcrite, traiterFile, balayerDevoirs, queuePreCorrection } from './file';
export { correctionPrompts } from './consignes';
export { joinTdSpace, startTdCopy, extendTdCopy, resetTdCopy, uploadCapture } from './td';
export { publishFeedback, listTdFeedback } from './retour';
export { nextTrainingExercise, getTrainingCorrection, startPromotion } from './entrainement';
export { getMyRank, setRankGoal, manageRankSeason, rankAdmin } from './rang';
export { deleteGrade, resetClassGrades, deleteSession, deleteClass, deleteStudent } from './notes';
