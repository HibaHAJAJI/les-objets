const prompt = require('prompt-sync')();
//1-Crée un objet etudiant
let etudiant ={
    nom:"hiba",
    age:22,
    sePresenter :function(){
        console.log("Bonjour, je m'appelle", this.nom ,"et j'ai ",this.age,"ans." );
    }
};
etudiant.sePresenter();
//2-Crée un objet personne
let personne ={
    nom:"samia",
    prenom:"sara",
    age:19
};
for(let info in personne){
    console.log(info + ":"+personne[info]);
}
//3-Crée un objet personne
let classe ={
    etudiants:["jihane","sara","nora"],
     afficherEtudiants :function(){
        console.log(this.etudiants);
     }
};
classe.afficherEtudiants();
//3-Crée un objet livres
let livres=[
     {titre:"arbre", auteur :"sara", anne:2012},
      {titre:"oiseau", auteur:"zineb", anne:2004},
       {titre:"fleure", auteur:"karima", anne:2020},

];

for(let act of livres){
console.log(act.titre);
}
//5


function trouverLivre(titre) { 
    let v 
    for (let livre of livres) {
        if (livre.titre ==titre){
            v=livre;
        } 
    }    
    return v;  
    
}
console.log(trouverLivre("arbre"));