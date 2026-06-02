// 1. Déclaration de fonction
function add1(a, b) {
return a + b;
}

// 2. Expression de fonction
const add2 = function (a, b) {
return a + b;
};
// 3. Arrow function
const add3 = (a, b) => a + b;
console.log(add1(2, 3)); // 5
console.log(add2(2, 3)); // 5
console.log(add3(2, 3)); // 5

/*Manipulez des données avec JavaScript*/

// let totalLivres = 500

// totalLivres += 50
// totalLivres -= 10
// totalLivres += 5

// console.log(totalLivres)

// let affichageTotalLivres = "Notre bibliothèque possède "
// affichageTotalLivres += totalLivres
// affichageTotalLivres += " livres."

// console.log(affichageTotalLivres)

// /* Prochain exercice */

// let monPersonnage = {
//     nom: "Wayne",
//     prenom: "Bruce",
//     age: 35,
//     couleurPreferee: "Bleu",
//     hobbies: "Faire du sport",
//     ville: "Gotham",
// }

// monPersonnage.age = 40
// monPersonnage.couleurPreferee = "Noir"
// monPersonnage.ville = "Metropolis"

// console.log(monPersonnage) /*Affiche l'intégralité des propriétés*/
// console.log(monPersonnage.ville) /*Affiche uniquement la propriété ville*/
// console.log(monPersonnage.couleurPreferee) /*Affiche uniquement la propriété couleurPreferee*/ /*Etc...*/

// /*Prochain exercice - LES OBJETS*/

// const monHero = {
//     nom: "Bruce",
//     prenom: "Wayne",
//     age: 35,
// }

// monHero.surnom = "Batman" /*Ajoute la propriété surnom*/

// let nom = monHero.nom /*Affiche uniquement la propriété nom*/

// console.log(nom) /*Affiche uniquement la propriété nom*/

/*Mise en pratique*/

// const tiket = {
//     nomFilm: "Batman",
//     prix: "13€",
//     numeroSalle: 7,
// }

// let nom = "GARGOUA" /*Affiche uniquement la propriété nom*/

// //il faut afficher ce message sur la borde --> Bonjour NOM, votre film NOMDEFILM est en salle NUMEROSALLE

// let texteAffichage = "Bonjour " + nom + ", votre film " + tiket.nomFilm + " est en salle " + tiket.numeroSalle + " au prix de " + tiket.prix /* Rajout du prix pour tester*/

// console.log(texteAffichage)

/*Créer des tableaux*/

// let nouveauFilm = "Titanic" /*Création d'une variable*/
// const listeFilms = ["Batman", "Superman", nouveauFilm] /*Création d'un tableau*/

// listeFilms.push("Star Wars") /*Ajoute un film au tableau*/
// listeFilms.pop() /*Supprime le dernier film du tableau*/


// console.log(listeFilms) /*Affiche l'intégralité du tableau*/
// // console.log(listeFilms[2]) /*Affiche uniquement la propriété 2 du tableau*/
// console.log(listeFilms.length) /*Affiche la longueur du tableau*/

/*Copier des valeurs entres elles*/

// let variable1 = 25 /*Création d'une variable d'une valeur de 25*/
// let variable2 = variable1 /*Création d'une variable qui prend la valeur de la variable 1*/

// variable2 = 30

// console.log(variable1)
// console.log(variable2)

// /*Idem mais avec des tableaux*/

// let variable1 = ["Batman", "Superman", "Flash", "Aquaman"] /*Création d'un tableau*/
// let variable2 = variable1 /*Création d'une variable qui prend la valeur de la variable 1*/

// variable2.push("Retour vers le futur")  /*Ajoute un film au tableau*/

// console.log(variable1)
// console.log(variable2)

// /*cet exemple ce nomme une copie par référence car les deux variables font références au même espace mémoire.*/ 

/*Mise en pratique*/

// let morceauxPreferes = ["Mickael Jackson - THILLER", "Mickael Jackson - BLACK ORPHAN", "mikael Jackson - DONT CARE ABOUT US"] /*Création d'un tableau*/

// morceauxPreferes.push("Mickael Jackson - WALK ON THE WILD SIDE")
// morceauxPreferes.push("Mickael Jackson - I WAS MADE TO LOVE YOU")

// morceauxPreferes.pop()

// console.log(morceauxPreferes)
