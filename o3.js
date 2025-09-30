
const prompt = require('prompt-sync')();
 
//1-Créer un objet entreprise
let entreprise ={
    adresse :{
   ville:"beni mellal",
    rue:"rue nouakchoute",
    codepostal:23000,
     }
};
console.log(entreprise.adresse);

//2. - Créer un tableau produits
 let produits=[
     {nom:"tide",prix:15, quantite:100},
     {nom:"maxi",prix:45, quantite:70},
      {nom:"areal",prix:22, quantite:55},
  
 ]
 
 let s
 for(let produit of produits){

    s=produit.prix*produit.quantite
     console.log(produit.nom,"la valeur est ",s);
 }
//3 Créer une classe 
class Animal{
   constructor(nom,type){
    this.nom =nom;
    this.type=type;
   }
     parler(){
     }
}
       let chien = new Animal("chien","chienpolice");
console.log(chien.nom,chien.type);

//4  tableau employes

let employes =[
   {nom:"lina", salaire:2500},
   {nom:"karim", salaire:7000},
   {nom:"farah",salaire:4500}
]
for(let i=0;i<employes.length;i++){
if(employes[i].salaire>3000){
   console.log("salaire plus grande",employes[i]);
}
}
//5 Créer une fonction cloner(obj)
function cloner(obj){
   return {...obj};
}
let student={nom:"sara",age:18,genre:"F",};
   let st= cloner(student);
 
console.log(st);