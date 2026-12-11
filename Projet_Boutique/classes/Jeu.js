export class Jeu {
  constructor(nom, prix, catégorie) {
    this.nom = nom;
    this.prix = prix;
    this.catégorie = catégorie;
  }
  afficherJeu() {
    return this.nom + " - " + this.prix + " € - " + this.catégorie;
  }
}
