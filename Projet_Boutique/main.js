import { verifierPrix } from "./fonctions/fonction.js";
import { calculerReduction } from "./fonctions/fonction.js";
import { JeuxDeDépart } from "./data/jeux.js";
import { Jeu } from "./classes/Jeu.js";
import { Boutique } from "./classes/─ Boutique.js";


let boutique = new Boutique();

for (let jeu of JeuxDeDépart) {
    boutique.ajouterJeu(new Jeu(jeu.nom,jeu.prix,jeu.catégorie,));
        
}


console.table(boutique.afficherJeu());
console.table(verifierPrix(50));


function afficherDansLaPage(liste){
    if (liste === undefined) {
        liste = boutique.jeu;
    }
}


