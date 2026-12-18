// Cas de TD partagés par scripts/test-devoir-ia.js et la capture de référence
// devoir-ia-td-avant-papier.json (faite le 2026-12-19, avant le barème papier) : le mode TD de
// functions/src/ia.ts ne doit pas changer d'un octet (message, schéma, prompt, contrôles).
function demandeTd() {
  return {
    attribution_id: 'attTd1', mode: 'td',
    enonce: 'Hauteur entre niveaux : [bloc c2] m. Joignez une capture de votre vue.',
    valeurs: { c1: { reponse_etudiant: '3,5', attendu: '3,60' } },
    corrige: { c2: 'ARRIÈRE (nord)', k1: 'Capture de la vue 3D filtrée' },
    bareme: [
      { id: 'c2', label: 'Face du ViewCube', points: 1, nature: 'champ', attendu: 'ARRIÈRE (nord)' },
      { id: 'j3', label: 'Justification', points: 1, nature: 'justification' },
      { id: 'k1', label: 'Capture de la vue 3D filtrée', points: 2, nature: 'capture', attendu: 'Capture de la vue 3D filtrée' }
    ],
    blocs: [{ id: 'c2', label: 'Face du ViewCube' }, { id: 'j3', label: 'Justification' }, { id: 'k1', label: 'Capture' }],
    reponse: { c2: 'la face arrière', j3: 'Lu dans la barre d\'options de la vue.', k1: '« capture déposée »' },
    images: [{ bloc_id: 'k1', consigne: 'Capture de la vue 3D filtrée', type_mime: 'image/png', base64: 'iVBORw0KGgo=' }]
  };
}
function sortieTd(modif) {
  const o = {
    attribution_id: 'attTd1', note_proposee: 4, note_max: 4,
    criteres: [
      { critere_id: 'c2', points_obtenus: 1, points_max: 1, statut: 'valide', justification: 'Face arrière.', extrait_reponse: 'la face arrière', incertain: false },
      { critere_id: 'j3', points_obtenus: 1, points_max: 1, statut: 'valide', justification: 'Lieu indiqué.', extrait_reponse: 'barre d\'options', incertain: false },
      { critere_id: 'k1', points_obtenus: 2, points_max: 2, statut: 'valide', justification: 'Vue visible et encadrée.', extrait_reponse: '', incertain: false }
    ],
    etapes: [],
    erreurs: [{ etiquette: 'valeur amont fausse', description: 'c1 faux, réutilisé correctement.', gravite: 'mineure', extrait_reponse: '', propagee: true, critere_ids: [] }],
    axes_progression: [], commentaire_pour_etudiant: 'Bien.', note_pour_enseignant: '', confiance: 0.9, alertes: []
  };
  if (modif) modif(o);
  return JSON.stringify(o);
}
function demandeTdRedigee() {
  const d = demandeTd();
  d.bareme = [
    { id: 'l1', label: 'Rôle du filtre de vue', points: 4, nature: 'long', attendu: 'Le filtre masque les éléments hors du lot.' },
    { id: 'j3', label: 'Justification', points: 1, nature: 'justification' },
    { id: 'k1', label: 'Capture de la vue 3D filtrée', points: 2, nature: 'capture', attendu: 'Capture de la vue 3D filtrée' }
  ];
  d.blocs = [{ id: 'l1', label: 'Rôle du filtre' }, { id: 'j3', label: 'Justification' }, { id: 'k1', label: 'Capture' }];
  d.reponse = { l1: 'Il cache ce qui n\'est pas dans le lot.', j3: 'Lu dans la barre d\'options de la vue.', k1: '« capture déposée »' };
  return d;
}
function sortieTdRedigee(modif) {
  return sortieTd((o) => {
    o.note_proposee = 7; o.note_max = 7;
    o.criteres = [
      { critere_id: 'l1', points_obtenus: 4, points_max: 4, statut: 'valide', justification: 'Idée présente.', extrait_reponse: 'Il cache ce qui n\'est pas dans le lot', incertain: false },
      { critere_id: 'j3', points_obtenus: 1, points_max: 1, statut: 'valide', justification: 'Lieu indiqué.', extrait_reponse: 'barre d\'options', incertain: false },
      { critere_id: 'k1', points_obtenus: 2, points_max: 2, statut: 'valide', justification: 'Vue encadrée.', extrait_reponse: '', incertain: false }
    ];
    if (modif) modif(o);
  });
}

module.exports = { demandeTd, sortieTd, demandeTdRedigee, sortieTdRedigee };
