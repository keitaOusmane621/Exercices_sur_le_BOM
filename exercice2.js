// Déclaration de la chaîne de caractères initiale
const phrase = " le dOm est un pont vers le web interactif. ";

// PARTIE B.i - Transformation de la phrase
// Suppression des espaces en début et fin avec trim()
const phraseSansEspaces = phrase.trim();
// Conversion en minuscules avec toLowerCase()
const phraseMinuscule = phraseSansEspaces.toLowerCase();
// Capitalisation de la première lettre avec charAt() et toUpperCase() + reste de la phrase
const phraseCorrigee = phraseMinuscule.charAt(0).toUpperCase() + phraseMinuscule.slice(1);

// Affichage du résultat
console.log("Phrase corrigée :", phraseCorrigee);

// PARTIE B.ii - Vérification de la présence du mot "pont"
// Utilisation de includes() pour vérifier si la chaîne contient "pont"
const contientPont = phraseCorrigee.includes("pont");
// Affichage du résultat boolean
console.log("La phrase contient 'pont' :", contientPont);

// PARTIE C - Défi : Extraction du mot "interactif"
// Recherche de l'index de début du mot "interactif"
const indexDebut = phraseCorrigee.indexOf("interactif");
// Extraction du mot "interactif" avec substring()
const motInteractif = phraseCorrigee.substring(indexDebut, indexDebut + "interactif".length);
// Alternative avec slice() : phraseCorrigee.slice(indexDebut, indexDebut + "interactif".length)

// Affichage du mot extrait
console.log("Mot extrait :", motInteractif);