// Déclaration du tableau d'objets utilisateurs
const utilisateurs = [
    { nom: 'Bouba', age: 30 },
    { nom: 'Ali', age: 25 },
    { nom: 'Oury', age: 40 },
];

// PARTIE A - Parcours avec forEach()
console.log("=== Parcours des utilisateurs ===");
// forEach() exécute une fonction pour chaque élément du tableau
utilisateurs.forEach(function(utilisateur) {
    // Affichage formaté pour chaque utilisateur
    console.log(`${utilisateur.nom} a ${utilisateur.age} ans.`);
});

// PARTIE B - Filtration avec filter()
console.log("\n=== Utilisateurs de 30 ans et plus ===");
// filter() crée un nouveau tableau avec les éléments qui passent le test
const utilisateurs30Plus = utilisateurs.filter(function(utilisateur) {
    // Retourne true si l'âge est >= 30, false sinon
    return utilisateur.age >= 30;
});
// Affichage du tableau filtré
console.log(utilisateurs30Plus);

// PARTIE C - Tri avec sort()
console.log("\n=== Tri par âge croissant ===");
// sort() trie le tableau en place (modifie l'original)
// Création d'une copie pour ne pas modifier l'original
const utilisateursTries = [...utilisateurs].sort(function(a, b) {
    // Comparaison des âges : retour négatif si a avant b, positif si b avant a
    return a.age - b.age;
});
// Affichage du tableau trié
console.log(utilisateursTries);

// Version alternative avec fonction fléchée
const utilisateursTriesArrow = [...utilisateurs].sort((a, b) => a.age - b.age);
console.log("Avec fonction fléchée :", utilisateursTriesArrow);