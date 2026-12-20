// =========================================================
// CartoDrone — donnees.js
// Les données de l'outil de recommandation, séparées de la logique (script.js).
// Chargé uniquement par pages/recommandation.html, AVANT script.js.
//
// Unités : toutes les quantités d'éléments sont en kilogrammes par hectare (kg/ha) :
//   azote exprimé en N, phosphore en P2O5, potassium en K2O.
// Les deux objets utilisent les MÊMES noms de champs et les MÊMES unités :
// votre script peut ainsi comparer, champ par champ, ce que le sol contient
// et ce dont la culture a besoin.
// =========================================================

// ===== VOTRE SOL : résultats de VOS analyses =====
// TODO : remplacez chaque null par vos résultats (fosse, laboratoire, drone).
// Le laboratoire donne souvent des mg/kg ou des % : la conversion en kg/ha
// fait partie du travail (MATH6). Piste : masse de terre d'un hectare (en t)
// = 10 000 m² × profondeur (m) × densité apparente (t/m³).
// Détaillez votre calcul dans docs/rapport-fosse.md.
const analyseSol = {
  parcelle: null,          // texte : nom ou lieu de la parcelle
  surfaceHa: null,         // nombre : surface mesurée par drone / GPS, en hectares (ha)
  profondeurCm: null,      // nombre : épaisseur de sol analysée, en centimètres (cm)
  densiteApparente: null,  // nombre : densité apparente du sol, en t/m³
  ph: null,                // nombre : pH eau
  azote: null,             // nombre : azote disponible, en kg N/ha
  phosphore: null,         // nombre : phosphore assimilable, en kg P2O5/ha
  potassium: null,         // nombre : potassium échangeable, en kg K2O/ha
  matiereOrganique: null,  // nombre : matière organique, en % (environ carbone organique × 1,72)
  texture: null            // texte : une des textures de la liste ci-dessous
};

// Textures possibles : écrivez-les TOUJOURS avec ces mots exacts, dans
// analyseSol comme dans besoinsCultures, sinon la comparaison échouera.
// "sableuse", "sablo-limoneuse", "limoneuse", "limono-argileuse", "argileuse"

// ===== BESOINS DES CULTURES : un objet par culture =====
// ⚠ Les valeurs du maïs sont INDICATIVES (un ordre de grandeur, pas une référence).
// Vérifiez-les avec votre formateur d'agronomie, indiquez votre source,
// puis passez aVerifier à false. La validité des informations est évaluée.
const besoinsCultures = [
  {
    id: "mais",                      // texte : identifiant unique, minuscules, sans accent ni espace
    nom: "Maïs",                     // texte : nom affiché
    nomScientifique: "Zea mays",     // texte
    rendementVise: 4,                // nombre : rendement visé, en tonnes de grain par hectare (t/ha)
    phMin: 5.5,                      // nombre : pH minimal toléré
    phMax: 7.5,                      // nombre : pH maximal toléré
    azote: 100,                      // nombre : besoin en azote, en kg N/ha
    phosphore: 40,                   // nombre : besoin en phosphore, en kg P2O5/ha
    potassium: 70,                   // nombre : besoin en potassium, en kg K2O/ha
    matiereOrganiqueMin: 2,          // nombre : matière organique minimale, en %
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"], // textures favorables
    aVerifier: true,                 // booléen : passez à false une fois les valeurs vérifiées
    source: "internet" // texte : d'où viennent ces valeurs
  }
  ,
  {
    id: "manioc",
    nom: "Manioc",
    nomScientifique: "Manihot esculenta",
    rendementVise: 15,
    phMin: 5,
    phMax: 7.5,
    azote: 60,
    phosphore: 30,
    potassium: 100,
    matiereOrganiqueMin: 1.5,
    textures: ["sableuse", "sablo-limoneuse", "limoneuse"],
    aVerifier: true,
    source: "internet"
  },
  {
    id: "riz",
    nom: "Riz",
    nomScientifique: "Oryza sativa",
    rendementVise: 3,
    phMin: 5,
    phMax: 7,
    azote: 80,
    phosphore: 40,
    potassium: 40,
    matiereOrganiqueMin: 2,
    textures: ["limoneuse", "limono-argileuse", "argileuse"],
    aVerifier: true,
    source: "internet"
  },
  {
    id: "igname",
    nom: "Igname",
    nomScientifique: "Dioscorea",
    rendementVise: 12,
    phMin: 5.5,
    phMax: 7,
    azote: 60,
    phosphore: 30,
    potassium: 100,
    matiereOrganiqueMin: 2,
    textures: ["sablo-limoneuse", "limoneuse"],
    aVerifier: true,
    source: "internet"
  },
  {
    id: "arachide",
    nom: "Arachide",
    nomScientifique: "Arachis hypogaea",
    rendementVise: 1.5,
    phMin: 5.5,
    phMax: 7,
    azote: 20,
    phosphore: 40,
    potassium: 40,
    matiereOrganiqueMin: 1.5,
    textures: ["sableuse", "sablo-limoneuse", "limoneuse"],
    aVerifier: true,
    source: "internet"
  }

    // TODO : ajoutez vos cultures ici, avec exactement les mêmes champs et les mêmes unités.
  // N'oubliez pas la virgule entre deux objets du tableau.
];



