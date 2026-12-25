/* =========================================================
   Spark Learning – engines/exerciceEngine.js
   Exercices à valeur : lecture du nombre tapé et comparaison, sans accès au DOM
   ========================================================= */

// Lit un nombre écrit à la française : « 1 250,5 », « −3 », « 2,5e-3 », « 4×10^-3 », « 12 % », « 16,4 kW ».
// Rend null si le texte ne commence pas par un nombre ou s'il en contient plusieurs.
function lireNombre(texte, unite) {
  let t = String(texte || '').trim()
    .replace(/[\u2212\u2013]/g, '-')
    .replace(/⁻/g, '-').replace(/[⁰¹²³⁴-⁹]/g, c => ({ '⁰': 0, '¹': 1, '²': 2, '³': 3 })[c] ?? c.charCodeAt(0) - 0x2070);
  // Unité retapée après le nombre : retirée si c'est bien celle de l'énoncé.
  const u = String(unite || '').replace(/[⁰¹²³⁴-⁹]/g, c => ({ '⁰': 0, '¹': 1, '²': 2, '³': 3 })[c] ?? c.charCodeAt(0) - 0x2070);
  if (u && t.toLowerCase().endsWith(u.toLowerCase())) t = t.slice(0, -u.length);
  t = t.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.').replace(/[×x*·]10\^?(?=[+-]?\d+$)/i, 'e');
  return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t) ? parseFloat(t) : null;
}

function estJuste(valeur, tirage) {
  const tolerance = tirage.tolerance !== undefined ? tirage.tolerance : 0.001;
  return Math.abs(valeur - tirage.answer) <= tolerance + 1e-9;
}

function nouvelEssai(exercice) {
  return exercice.type === 'libre'
    ? { ouverte: false }
    : { tirage: exercice.generate(), saisie: '', etat: 'attente', indice: false, solution: false };
}

// État après validation : 'illisible', 'juste' ou 'faux'. Une valeur fausse affiche l'indice.
function validerEssai(essai, saisie) {
  const valeur = lireNombre(saisie, essai.tirage.unit);
  const etat = valeur === null ? 'illisible' : estJuste(valeur, essai.tirage) ? 'juste' : 'faux';
  return { ...essai, saisie, etat, indice: essai.indice || etat === 'faux', solution: essai.solution || etat === 'juste' };
}
