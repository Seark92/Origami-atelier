const BRAND = "L'Atelier Origami";

const PRODUCTS = [
  {
    id: "boucles-grue",
    name: "Boucles d'oreilles Grue",
    cat: "bijoux",
    price: 24,
    desc: "Petites grues pliées en washi, montées sur crochets dorés. Légères et hypoallergéniques.",
    img: "assets/img/crane.svg",
    featured: true
  },
  {
    id: "collier-etoile",
    name: "Collier Étoile dorée",
    cat: "bijoux",
    price: 32,
    desc: "Étoile pliée en papier métallisé doré, chaîne fine plaquée or. Fermeture mousqueton.",
    img: "assets/img/star.svg",
    featured: true
  },
  {
    id: "guirlande-grues",
    name: "Guirlande de grues",
    cat: "deco",
    price: 29,
    desc: "Dix mini grues suspendues sur un fil de coton naturel, 2 mètres. Parfaite pour une chambre ou un bureau.",
    img: "assets/img/garland.svg",
    featured: true
  },
  {
    id: "bracelet-tresse",
    name: "Bracelet tressé papier",
    cat: "bijoux",
    price: 18,
    desc: "Bandelettes de papier washi tressées et vernies, fermoir coulissant ajustable.",
    img: "assets/img/leaf.svg",
    featured: false
  },
  {
    id: "boucles-papillon",
    name: "Boucles d'oreilles Papillon",
    cat: "bijoux",
    price: 22,
    desc: "Papillons bicolores en papier japonais, montés sur puces en acier inoxydable.",
    img: "assets/img/butterfly.svg",
    featured: false
  },
  {
    id: "boucles-feuille",
    name: "Boucles d'oreilles Feuille",
    cat: "bijoux",
    price: 20,
    desc: "Feuilles pliées en duo vert sauge, finies au vernis mat. Crochets argentés.",
    img: "assets/img/leaf.svg",
    featured: false
  },
  {
    id: "mobile-constellation",
    name: "Mobile Constellation",
    cat: "deco",
    price: 39,
    desc: "Étoiles et lunes suspendues à différentes hauteurs sur bois flotté. Mobile de chambre ou de salon.",
    img: "assets/img/mobile.svg",
    featured: false
  },
  {
    id: "boite-cadeau",
    name: "Boîte cadeau pliée",
    cat: "deco",
    price: 12,
    desc: "Boîte masu pliée dans un seul carré de papier, ruban de finition. Idéale pour offrir un bijou.",
    img: "assets/img/box.svg",
    featured: false
  },
  {
    id: "marque-page",
    name: "Marque-page origami",
    cat: "deco",
    price: 6,
    desc: "Marque-page en forme de grue, papier washi double face. Lot de 1, emballé dans une enveloppe kraft.",
    img: "assets/img/bookmark.svg",
    featured: false
  },
  {
    id: "carte-pop-up",
    name: "Carte pop-up Grue",
    cat: "deco",
    price: 9,
    desc: "Carte A6 avec une grue en pop-up à l'ouverture, papier texturé, enveloppe incluse.",
    img: "assets/img/card.svg",
    featured: false
  }
];

function formatPrice(value) {
  return value.toFixed(2).replace(".", ",") + " €";
}
