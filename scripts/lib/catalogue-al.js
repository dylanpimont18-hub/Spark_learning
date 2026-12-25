/* Spark Learning – scripts/lib/catalogue-al.js
   Catalogue de l'accès libre, écrit à la main : matières, thèmes, cours et sujets, dans l'ordre d'affichage.
   Ajouter un contenu ici, puis lancer : node scripts/generer-index-al.js */
'use strict';

const COURS = {
  fed: [
    ['Bâtiment et thermique', ['fed-bts-a2-1-genie-civil', 'fed-bts-a1-2-hygrothermie', 'fed-bts-a1-1-thermique-tubes', 'fed-bts-a2-3-bilan-thermique', 'fed-bts-a2-4-dju', 'fed-bts-a2-2-std', 'gc-bts-re2020', 'fed-bts-a7-acoustique']],
    ['Chauffage', ['fed-bts-a8-combustion', 'fed-bts-b1-1-production-chauffage', 'fed-bts-b1-2-emission-chauffage', 'fed-bts-b10-stockage-energie']],
    ['Eau sanitaire', ['fed-bts-b3-1-alimentation-efs', 'fed-bts-b3-2-production-ecs', 'fed-bts-b3-3-traitement-eau-sanitaire', 'fed-bts-b3-4-eaux-usees']],
    ['Ventilation et traitement d\'air', ['fed-bts-a4-traitement-air', 'fed-bts-b2-1-ventilation', 'fed-bts-b2-2-climatisation', 'fed-bts-b2-3-desenfumage']],
    ['Réseaux hydrauliques et aérauliques', ['fed-bts-a3-dynamique-fluides', 'fed-bts-b4-1-reseaux-hydrauliques', 'fed-bts-b4-2-reseaux-aerauliques']],
    ['Froid et pompes à chaleur', ['fed-bts-a5-thermodynamique-appliquee', 'fed-bts-b5-1-compresseurs-volumetriques', 'fed-bts-b5-2-compresseurs-centrifuges', 'fed-bts-b5-3-evaporateurs', 'fed-bts-b5-4-detendeurs', 'fed-bts-b5-5-rejet-chaleur', 'fed-bts-b5-6-composants-annexes-froid', 'fed-bts-b5-7-organes-regulation-frigorifique', 'fed-bts-b5-8-retour-huile', 'fed-bts-b5-9-securite-froid', 'fed-bts-b5-10-tuyauteries-froid', 'fed-bts-b5-11-recuperation-energie-froid', 'fed-bts-b5-12-systemes-frigorifiques-avances', 'fed-bts-b5-13-stockage-froid', 'gc-bts-fluides-reglementation', 'gc-bts-fluides-charge', 'gc-bts-fluides-etancheite']],
    ['Régulation et suivi des consommations', ['fed-bts-b11-regulation', 'fed-bts-b8-1-architecture-systemes-centralises', 'fed-bts-b8-2-domaines-applications-gtb', 'fed-bts-b9-comptage-energies', 'si-bts-gestion-energie']],
    ['Électricité et éclairage', ['fed-bts-c1-1-distribution-bt', 'fed-bts-c2-1-moteurs-electriques', 'fed-bts-c2-2-variation-vitesse', 'fed-bts-c3-gestion-energie-electrique', 'fed-bts-b7-eclairage']],
    ['Énergies renouvelables', ['fed-bts-b6-1-photovoltaique', 'fed-bts-b6-2-eolien', 'fed-bts-b6-3-cogeneration', 'fed-bts-b6-4-pile-combustible']],
    ['Réseaux de communication', ['fed-bts-d1-1-medias-communication', 'fed-bts-d1-2-standards-communication', 'fed-bts-d2-1-reseaux-informatiques', 'fed-bts-d2-2-vdi', 'fed-bts-d2-3-telephonie']],
    ['Étude et chiffrage d\'une affaire', ['gc-bts-marches-acteurs', 'gc-bts-chiffrage', 'gc-bts-plans-recolement', 'gc-bts-bim']],
    ['Chantier et mise en service', ['gc-bts-preparation-chantier', 'gc-bts-prevention-risques', 'gc-bts-securite-habilitations', 'gc-bts-suivi-affaire', 'gc-bts-metrologie', 'gc-bts-mise-en-service', 'gc-bts-optimisation']]
  ],
  physique: [
    ['Mesure et sécurité', ['physique-bts-mesures-incertitudes', 'si-bts-capteurs-industriels', 'physique-bts-securite-chimique']],
    ['Fluides', ['physique-bts-statique-fluides', 'physique-bts-dynamique-fluides']],
    ['Thermodynamique et transferts thermiques', ['physique-bts-thermodynamique', 'physique-bts-changements-etat', 'physique-bts-gaz-premier-principe', 'physique-bts-machines-thermiques', 'physique-bts-convection-rayonnement']],
    ['Chimie et matériaux', ['physique-bts-structure-matiere', 'physique-bts-chimie-solutions', 'physique-bts-traitement-eau', 'physique-bts-reaction-combustion', 'physique-bts-oxydoreduction', 'physique-bts-materiaux']],
    ['Électricité', ['physique-bts-circuits-continu', 'physique-bts-regime-sinusoidal', 'physique-bts-triphase', 'physique-bts-electromagnetisme', 'si-bts-electrotechnique', 'physique-bts-convertisseurs']],
    ['Ondes', ['physique-bts-ondes-acoustique']]
  ],
  maths: [
    ['Remise à niveau', ['bts-prep-si-unites', 'bts-prep-puissances', 'bts-prep-conversions', 'bts-prep-analyse-dim', 'bts-prep-proportionnalite', 'bts-prep-calcul-litteral', 'bts-prep-equations', 'bts-prep-equations-transf', 'bts-prep-fonctions', 'bts-prep-graphiques', 'bts-prep-donnees-techniques', 'bts-prep-trigonometrie', 'bts-prep-vecteurs', 'bts-prep-logarithme']],
    ['Fonctions et calcul intégral', ['bts-fonctions-reelles', 'bts-derivation-appliquee', 'bts-integrales-appliquees']],
    ['Équations différentielles', ['bts-eq-diff-1', 'eq-diff-2']],
    ['Géométrie et nombres complexes', ['bts-configurations-geometriques', 'complexes']],
    ['Statistiques', ['statistiques', 'bts-stats-deux-variables']],
    ['Probabilités', ['bts-probas-conditionnelles', 'bts-probas-discretes', 'bts-loi-geometrique', 'bts-loi-normale', 'bts-loi-exponentielle']],
    ['Estimation et tests', ['bts-estimation', 'bts-tests-hypotheses']]
  ]
};

// Cours communs aux deux BTS, mais plus exigés en GCB (mention « Renforcé » dans la liste GCB).
// Un cours dont `programmes` ne contient que 'gcb' porte la mention « Nouveau ».
const RENFORCES_GCB = [
  'gc-bts-re2020', 'gc-bts-marches-acteurs', 'gc-bts-plans-recolement', 'gc-bts-preparation-chantier',
  'gc-bts-prevention-risques', 'gc-bts-securite-habilitations', 'gc-bts-mise-en-service',
  'gc-bts-fluides-reglementation',
  'fed-bts-b5-1-compresseurs-volumetriques', 'fed-bts-b5-3-evaporateurs', 'fed-bts-b5-4-detendeurs',
  'fed-bts-b5-6-composants-annexes-froid', 'fed-bts-b5-9-securite-froid', 'fed-bts-b5-10-tuyauteries-froid'
];

// Cours visibles dans les deux BTS, mais utiles en complément seulement en GCB (mention « Complément »).
const COMPLEMENTS_GCB = ['eq-diff-2', 'complexes'];

module.exports = { COURS, RENFORCES_GCB, COMPLEMENTS_GCB };
