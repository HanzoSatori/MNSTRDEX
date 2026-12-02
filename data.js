// ============================================================
//  LES DONNÉES DU MNSTRDEX
//
//  Pour chaque canette :
//   - image   : le nom du fichier PNG (fond transparent) rangé dans
//               le dossier "images". Tant qu'il n'existe pas, une
//               canette de remplacement est dessinée à sa place.
//   - couleur : la couleur de la canette (sert au halo lumineux).
//   - note    : VOTRE note sur 10 (ex. 8.5). Laissez null tant que
//               vous ne l'avez pas notée.
//
//  Pour ajouter une canette : copiez un bloc { ... }, collez-le à la
//  fin de la liste (avec une virgule) et changez les valeurs.
// ============================================================

const BOISSONS = [
  {
    nom: "Monster Energy",
    gamme: "Original",
    image: "original.png",
    couleur: "#3bd16f",
    gout: "Le goût historique : sucré et acidulé, aux notes d'agrumes et de bonbon.",
    sucre: true,
    note: null
  },
  {
    nom: "Ultra",
    gamme: "Ultra",
    image: "ultra.png",
    couleur: "#e8e8e8",
    gout: "Léger et pétillant, aux agrumes discrets.",
    sucre: false,
    note: null
  },
  {
    nom: "Ultra Paradise",
    gamme: "Ultra",
    image: "ultra-paradise.png",
    couleur: "#9be15d",
    gout: "Frais et végétal : kiwi, citron vert et une touche de concombre.",
    sucre: false,
    note: null
  },
  {
    nom: "Ultra Watermelon",
    gamme: "Ultra",
    image: "ultra-watermelon.png",
    couleur: "#ff6b8b",
    gout: "Pastèque juteuse, douce et rafraîchissante.",
    sucre: false,
    note: null
  },
  {
    nom: "Ultra Fiesta Mango",
    gamme: "Ultra",
    image: "ultra-fiesta-mango.png",
    couleur: "#ffb03b",
    gout: "Mangue mûre, ensoleillée et légèrement acidulée.",
    sucre: false,
    note: null
  },
  {
    nom: "Ultra Gold",
    gamme: "Ultra",
    image: "ultra-gold.png",
    couleur: "#f2c94c",
    gout: "Ananas doré, tropical et doux.",
    sucre: false,
    note: null
  },
  {
    nom: "Mango Loco",
    gamme: "Juice",
    image: "mango-loco.png",
    couleur: "#3ec6e0",
    gout: "Cocktail de jus exotiques, dominé par la mangue.",
    sucre: true,
    note: null
  },
  {
    nom: "Pipeline Punch",
    gamme: "Juice",
    image: "pipeline-punch.png",
    couleur: "#ff7eb6",
    gout: "Punch tropical : fruit de la passion, orange et goyave.",
    sucre: true,
    note: null
  },
  {
    nom: "Pacific Punch",
    gamme: "Juice",
    image: "pacific-punch.png",
    couleur: "#ff5a4e",
    gout: "Punch fruité aux fruits rouges et agrumes.",
    sucre: true,
    note: null
  },
  {
    nom: "Khaotic",
    gamme: "Juice",
    image: "khaotic.png",
    couleur: "#ff9f1c",
    gout: "Agrumes intenses, façon jus d'orange pétillant.",
    sucre: true,
    note: null
  }
];
