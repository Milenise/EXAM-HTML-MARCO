import { verifierPrix } from "./fonctions/fonction.js";
import { calculerReduction } from "./fonctions/fonction.js";
import { JeuxDeDépart } from "./data/jeux.js";
import { Jeu } from "./classes/Jeu.js";
import { Boutique } from "./classes/─ Boutique.js";

let boutique = new Boutique();

for (let jeu of JeuxDeDépart) {
  boutique.ajouterJeu(new Jeu(jeu.nom, jeu.prix, jeu.categorie));
}

console.table(boutique.afficherJeu());
console.table(verifierPrix(50));

function afficherDansLaPage(liste) {
  if (liste === undefined) {
    liste = boutique.jeu;
  }

  let zone = document.getElementById("liste-jeux");
  zone.innerHTML = "";

  for (let JeuX of liste) {
    zone.innerHTML += `
      <div class="carte">
        <h3>${JeuX.nom}</h3>
        <p>Prix : ${JeuX.prix}€ → ${calculerReduction(JeuX.prix)}€</p>
        <p>Genre : ${JeuX.categorie}</p>
        <p>${verifierPrix(JeuX.prix)}</p>
        <button class="btn-suppr">Supprimer</button>
      </div>`;
  }
  document.getElementById("compteur").textContent =
    "Nombre de jeu : " + boutique.nombreJeu();

  let boutons = document.querySelectorAll(".btn-suppr");
  for (let bouton of boutons) {
    bouton.addEventListener("click", function (event) {
      let index = 0;
      for (let b of boutons) {
        if (b === event.target) {
          break;
        }
        index = index + 1;
      }
      boutique.supprimerJeu(index);
      afficherDansLaPage();
    });
  }
}

afficherDansLaPage();

document
  .getElementById("form-ajout")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    let titre = document.getElementById("nom").value;
    let prix = Number(document.getElementById("prix").value);
    let Categorie = document.getElementById("categorie").value;

    if (titre === "" || Categorie === "" || prix === 0) {
      alert("Tous les champs doivent être remplis");
      return;
    }

    let doublon = boutique.jeu.find(function (jeu) {
      return jeu.titre === titre;
    });
    if (doublon !== undefined) {
      alert("Ce jeu existe déjà");
      return;
    }

    let NewJeu = new Jeu(nom, prix, Categorie);
    boutique.ajouterJeu(NewJeu);
    afficherDansLaPage();

    document.getElementById("nom").value = "";
    document.getElementById("prix").value = "";
    document.getElementById("categorie").value = "";
  });

document.getElementById("btn-longs").addEventListener("click", function () {
  let cartes = document.querySelectorAll(".carte");

  let i = 0;
  for (let carte of cartes) {
    if (boutique.jeu[i].prix > 60) {
      carte.classList.add("jeu-cher");
    }
    i = i + 1;
  }
});

document.getElementById("recherche").addEventListener("input", function () {
  let texte = document.getElementById("recherche").value.toLowerCase();
  let resultat = boutique.jeu.filter(function (jeu) {
    return jeu.nom.toLowerCase().includes(texte);
  });
  afficherDansLaPage(resultat);
});

document.getElementById("filtre-genre").addEventListener("change", function () {
  let genreChoisi = document.getElementById("filtre-genre").value;
  if (genreChoisi === "Tous") {
    afficherDansLaPage();
    return;
  }
  let resultat = boutique.jeu.filter(function (jeu) {
    return jeu.categorie === genreChoisi;
  });
  afficherDansLaPage(resultat);
});

document.getElementById("btn-reset").addEventListener("click", function () {
  document.getElementById("recherche").value = "";
  document.getElementById("filtre-genre").value = "Tous";
  document.getElementById("nom").value = "";
  document.getElementById("prix").value = "";

  afficherDansLaPage();
});
