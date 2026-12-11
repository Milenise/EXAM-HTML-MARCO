export class Boutique {
  constructor() {
    this.jeu = [];
  }

  ajouterJeu(jeu) {
    this.jeu.push(jeu);
  }

  supprimerJeu(jeu) {
    this.jeu.splice(jeu, 1);
  }

  afficherJeu() {
    return this.jeu;
  }

  nombreJeu() {
    return this.jeu.length;
  }
}
