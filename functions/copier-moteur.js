// Copie les moteurs purs partagés avec le navigateur (sources uniques : js/devoir/devoirEngine.js
// et js/devoir/devoirTd.js, js/devoir/devoirAntitriche.js, js/devoir/devoirEntrainement.js, js/devoir/devoirRang.js) dans functions/vendor/ avant la compilation : un déploiement de
// fonctions n'embarque que le dossier functions/. Les copies ne sont pas versionnées.
const fs = require('fs');
const path = require('path');
fs.mkdirSync(path.join(__dirname, 'vendor'), { recursive: true });
['devoirEngine.js', 'devoirTd.js', 'devoirAntitriche.js', 'devoirEntrainement.js', 'devoirRang.js'].forEach((nom) => {
  fs.copyFileSync(path.join(__dirname, '..', 'js', 'devoir', nom), path.join(__dirname, 'vendor', nom));
  console.log('moteur copié → functions/vendor/' + nom);
});
