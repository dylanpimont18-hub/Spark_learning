/* =========================================================
   Spark Learning – engines/quizEngine.js
   Quiz : tirage de l'ordre des réponses, sans accès au DOM
   ========================================================= */

function melanger(liste) {
  const t = liste.slice();
  for (let i = t.length - 1; i > 0; i--) {          // Fisher-Yates : toutes les permutations équiprobables
    const j = Math.floor(Math.random() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t;
}

// Questions dans l'ordre du cours, réponses de chacune dans un ordre tiré au hasard à chaque essai.
function tirerQuiz(mod) {
  return mod.quiz.map(q => ({
    q: q.q,
    figure: q.figure,
    correction: q.correction,
    options: melanger(q.options.map((texte, i) => ({ texte, juste: i === q.answer })))
  }));
}

function scoreQuiz(pool, reponses) {
  return pool.filter((q, i) => reponses[i] !== undefined && q.options[reponses[i]].juste).length;
}
