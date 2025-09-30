
const prompt = require('prompt-sync')();
// 1-créer un objet voiture
 let voiture = {
    marque:"ferrari",
    modele:"nnnn",
    annee :2023,
 };
 console.log(voiture.marque,voiture.modele ,voiture.annee);
 //2- affiche marque et annee
 console.log(voiture.marque, voiture.annee);
 //3- Modifié l’année
 voiture.annee = 2010
  console.log(voiture.annee);
  //4-Ajoute une propriété couleur 
  voiture.couleur ="noir";
  console.log(voiture.couleur);
  //5- Supprime la propriété
  delete voiture.modele;
console.log(voiture);