export const phone = "237656495288";
export const whatsapp = (message: string) =>
  "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
export const chat = whatsapp(
  "Bonjour Volt-Relais, j’aimerais me renseigner sur vos groupes électrogènes à Douala.",
);

export const generators = [
  {
    id: 1,
    name: "KEMAGE 2,8 kVA",
    category: "Portable",
    outputLabel: "2,8 kVA",
    image: "/images/kemage-28.webp",
    summary:
      "Un format compact pour un besoin ponctuel, du stand de vente à la petite réception.",
    example:
      "Pour un stand, précisez le nombre de lampes, les appareils de paiement et les éventuels équipements de froid. L’équipe vérifiera si ce format suffit.",
  },
  {
    id: 2,
    name: "KEMAGE 3,5 kVA",
    category: "Portable",
    outputLabel: "3,5 kVA",
    image: "/images/kemage-35.webp",
    summary:
      "Un peu plus de puissance pour réunir éclairage et sonorisation lors d’une cérémonie.",
    example:
      "Pour un mariage, demandez au DJ la puissance de sa sono et ajoutez les projecteurs et le matériel du traiteur à votre liste.",
  },
  {
    id: 3,
    name: "KEMAGE KMD7000E2R",
    category: "Diesel",
    outputLabel: "Sur demande",
    image: "/images/kemage-kmd7000e2r.jpg",
    summary:
      "Un groupe diesel sur châssis ouvert pour étudier les besoins d’un atelier ou d’un chantier.",
    example:
      "Pour un atelier, notez les outils qui démarrent en même temps et les périodes de travail prévues chaque jour.",
  },
  {
    id: 4,
    name: "KEMAGE KMD13000E2R",
    category: "Diesel",
    outputLabel: "Sur demande",
    image: "/images/kemage-kmd13000e2r.jpg",
    summary:
      "Une référence diesel à étudier pour les activités qui mobilisent plusieurs machines.",
    example:
      "Pour un commerce, séparez les appareils qui doivent rester alimentés en continu de ceux que vous utilisez seulement à certains moments.",
  },
  {
    id: 5,
    name: "KEMAGE KM5000i",
    category: "Inverter",
    outputLabel: "3,5 kW nominal",
    image: "/images/kemage-km5000i.jpg",
    summary:
      "Un modèle inverter mobile pour les projets qui associent matériel électronique et déplacements.",
    example:
      "Pour un tournage, listez les éclairages et les chargeurs et précisez si la prise de son impose une contrainte de bruit.",
  },
];
export type Generator = (typeof generators)[number];
