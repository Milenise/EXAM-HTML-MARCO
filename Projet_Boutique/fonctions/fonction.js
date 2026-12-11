export function calculerReduction(prix) {
  if (prix > 60) {
    return prix * 0.90;
  }
  return prix;
}

export function verifierPrix(prix) {
  if (prix > 70) {
    return "Jeu cher";
  }
  return "Prix correct";
}

