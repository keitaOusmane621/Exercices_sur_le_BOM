// Déclaration de l'objet voiture
const voiture = { 
    marque: 'Renault', 
    couleur: 'bleu', 
    annee: 2020 
};

// PARTIE A - Inspection des propriétés
console.log("=== Inspection de l'objet voiture ===");

// Object.keys() retourne un tableau des clés de l'objet
const cles = Object.keys(voiture);
console.log("Clés de l'objet :", cles);

// Object.values() retourne un tableau des valeurs de l'objet
const valeurs = Object.values(voiture);
console.log("Valeurs de l'objet :", valeurs);

// Object.entries() retourne un tableau de tableaux [clé, valeur]
const entrees = Object.entries(voiture);
console.log("Entrées de l'objet :", entrees);

// PARTIE B - Copie d'objet
console.log("\n=== Copie de l'objet voiture ===");

// Méthode 1 : Object.assign() - Crée une copie superficielle
const voitureRouge1 = Object.assign({}, voiture);
// Modification de la propriété couleur sur la copie
voitureRouge1.couleur = 'rouge';

// Méthode 2 : Opérateur spread (recommandé) - Plus moderne et concis
const voitureRouge2 = { ...voiture, couleur: 'rouge' };

// Affichage des résultats
console.log("Objet original :", voiture);
console.log("Copie avec Object.assign() :", voitureRouge1);
console.log("Copie avec spread operator :", voitureRouge2);

// Vérification que l'original n'a pas été modifié
console.log("L'original est-il modifié ?", voiture.couleur === 'bleu' ? "Non" : "Oui");