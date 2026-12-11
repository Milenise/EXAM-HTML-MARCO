export class Jeu {
  constructor(nom, prix, categorie) {
    this.nom = nom;
    this.prix = prix;
    this.categorie = categorie;
  }
  afficherJeu() {
    return this.nom + " - " + this.prix + " € - " + this.categorie;
  }
}
