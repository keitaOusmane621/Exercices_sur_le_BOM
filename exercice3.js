// Déclaration des variables numériques
const prixBrut = 11.6789; // Nombre avec décimales
const tauxTVA = "19.6"; // Chaîne de caractères représentant un nombre

// PARTIE A - Formatage du prix avec 2 décimales
// toFixed(2) convertit le nombre en chaîne avec 2 décimales
const prixFormate = prixBrut.toFixed(2);
// Affichage du prix formaté et de son type
console.log("Prix formaté :", prixFormate);
console.log("Type de prixFormate :", typeof prixFormate); // Affichera "string"

// PARTIE B - Conversion de la chaîne en nombre entier
// parseInt() convertit une chaîne en nombre entier (ignore les décimales)
const tauxTVAEntier = parseInt(tauxTVA);
// Affichage du résultat de la conversion
console.log("Taux TVA en entier :", tauxTVAEntier);

// PARTIE C - Défi : Vérification si c'est un entier valide
// Number.isInteger() vérifie si la valeur est un nombre entier
const estEntier = Number.isInteger(tauxTVAEntier);
// Affichage du résultat de la vérification
console.log("Le taux TVA converti est un entier valide :", estEntier);

// Bonus : Conversion avec décimales avec parseFloat()
const tauxTVADecimal = parseFloat(tauxTVA);
console.log("Taux TVA avec décimales :", tauxTVADecimal);