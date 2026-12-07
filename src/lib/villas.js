export const VILLA_NAMES = {
  11: "Drift",
  12: "Pearl",
  13: "Azure",
  14: "Breeze",
  15: "Wave",
};

export const villaName = (n) => VILLA_NAMES[String(n)] || null;

export const villaLabel = (n) => {
  const name = villaName(n);
  return name ? `Villa ${name}` : `Villa ${n}`;
};

export const PHASE3_VILLAS = [
  { n: "11", position: "jardin", status: "available" },
  { n: "12", position: "jardin", status: "available" },
  { n: "13", position: "centre", status: "available" },
  { n: "14", position: "plage", status: "available" },
  { n: "15", position: "plage", status: "option" },
];

export const PHASE3_COUNT = PHASE3_VILLAS.length;
export const PHASE3_AVAILABLE_COUNT = PHASE3_VILLAS.filter((villa) => villa.status === "available").length;
export const PHASE3_OPTION_COUNT = PHASE3_VILLAS.filter((villa) => villa.status === "option").length;

export const VILLA_POSITIONS = {
  jardin: { fr: "Côté jardin", en: "Garden side" },
  centre: { fr: "Au centre du domaine", en: "Centre of the estate" },
  plage: { fr: "Près de l'accès plage est", en: "By the east beach access" },
};

export const VILLA_BLURBS = {
  11: {
    fr: "Côté jardin, la première des cinq : deux chambres en suite, bassin privé, jardin clos.",
    en: "On the garden side, the first of the five: two en-suite bedrooms, a private pool, an enclosed garden.",
  },
  12: {
    fr: "Voisine de Drift, avec la possibilité de réunir les deux villas par une porte communicante — l'adresse des familles.",
    en: "Next door to Drift, with the option to link both villas through a connecting door — the address for families.",
  },
  13: {
    fr: "Au centre du domaine, entre les villas du jardin et celles de la plage : la position la plus centrale de la collection.",
    en: "At the heart of the estate, between the garden villas and the beach villas: the most central position in the collection.",
  },
  14: {
    fr: "Près de l'accès plage est : les vagues en fond sonore, le bassin privé et deux chambres en suite.",
    en: "By the east beach access: the sound of the waves, the private pool and two en-suite bedrooms.",
  },
  15: {
    fr: "La dernière parcelle de la collection, près de l'accès plage est — et la dernière à porter un nom.",
    en: "The last plot of the collection, by the east beach access — and the last to carry a name.",
  },
};