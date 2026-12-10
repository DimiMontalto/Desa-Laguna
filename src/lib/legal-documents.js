export const LEGAL_LANGUAGES = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "id", name: "Bahasa Indonesia" },
];

export const LEGAL_DOCUMENTS = {
  "/legal-notice": {
    file: "legal-notice",
    labels: { en: "Legal Notice", fr: "Mentions légales", id: "Informasi Hukum" },
    descriptions: {
      en: "Read the legal notice for the Desa Laguna website, including website operation and content rights.",
      fr: "Consultez les mentions légales du site Desa Laguna, dont les informations sur son exploitation et les droits sur les contenus.",
      id: "Baca informasi hukum situs Desa Laguna, termasuk pengelolaan situs dan hak atas konten.",
    },
  },
  "/terms-and-conditions": {
    file: "terms-and-conditions",
    labels: { en: "Terms and Conditions", fr: "Conditions générales", id: "Syarat dan Ketentuan" },
    descriptions: {
      en: "Read Desa Laguna’s terms for website use, villa enquiries and reservations.",
      fr: "Consultez les conditions de Desa Laguna relatives à l’utilisation du site, aux demandes sur les villas et aux réservations.",
      id: "Baca syarat Desa Laguna mengenai penggunaan situs, permintaan informasi vila, dan pemesanan.",
    },
  },
  "/privacy": {
    file: "privacy-policy",
    labels: { en: "Privacy Policy", fr: "Politique de confidentialité", id: "Kebijakan Privasi" },
    descriptions: {
      en: "Read Desa Laguna’s privacy policy, including how it handles enquiry data and your choices.",
      fr: "Consultez la politique de confidentialité de Desa Laguna, le traitement des demandes et vos choix.",
      id: "Baca kebijakan privasi Desa Laguna, termasuk pemrosesan data dari permintaan informasi dan pilihan Anda.",
    },
  },
  "/cookie-policy": {
    file: "cookie-policy",
    labels: { en: "Cookie Policy", fr: "Politique relative aux cookies", id: "Kebijakan Cookie" },
    descriptions: {
      en: "Read Desa Laguna’s cookie policy and find out how to change your tracking preferences.",
      fr: "Consultez la politique relative aux cookies de Desa Laguna et modifiez vos préférences de suivi.",
      id: "Baca kebijakan cookie Desa Laguna dan cara mengubah pengaturan pelacakan Anda.",
    },
  },
};

export function legalLanguage(search) {
  if (search.docLang === "id") return "id";
  return search.lang === "fr" ? "fr" : "en";
}

export function legalLanguageSearch(lang) {
  return {
    lang: lang === "fr" ? "fr" : undefined,
    docLang: lang === "id" ? "id" : undefined,
  };
}
