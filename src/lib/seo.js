import { LEGAL_DOCUMENTS, LEGAL_LANGUAGES } from "./legal-documents";

export const SITE_ORIGIN = "https://desa-laguna.com";

const pages = {
  "/": {
    fr: ["Villas à vendre à Mushroom Bay, Nusa Lembongan | Desa Laguna", "Découvrez Desa Laguna, un domaine de villas avec piscine privée près de Mushroom Bay. Consultez les disponibilités de la phase 3 et demandez le dossier investisseur."],
    en: ["Villas for sale in Mushroom Bay, Nusa Lembongan | Desa Laguna", "Explore Desa Laguna private pool villas near Mushroom Bay. View Phase 3 availability and request the investment brochure."],
  },
  "/villas": {
    fr: ["Villas avec piscine privée à Nusa Lembongan | Desa Laguna", "Découvrez les plans, les équipements et les photos des villas de la phase 3 à Mushroom Bay, Nusa Lembongan."],
    en: ["Private pool villas in Nusa Lembongan | Desa Laguna", "See the floor plans, facilities and photos for the Phase 3 private pool villas near Mushroom Bay in Nusa Lembongan."],
  },
  "/availability": {
    fr: ["Disponibilités des villas de la phase 3 | Desa Laguna", "Consultez les prix, les plans et la disponibilité des cinq villas de la phase 3 à Mushroom Bay."],
    en: ["Phase 3 villa availability | Desa Laguna", "Compare pricing, floor plans and availability across the five Phase 3 villas near Mushroom Bay."],
  },
  "/complexe": {
    fr: ["Le domaine et ses équipements | Desa Laguna", "Découvrez le padel, la pétanque, les jardins et les espaces partagés réservés aux résidents de Desa Laguna."],
    en: ["The estate and its facilities | Desa Laguna", "Explore the padel court, gardens, lounge and other resident facilities at Desa Laguna."],
  },
  "/investment": {
    fr: ["Investissement immobilier à Nusa Lembongan | Desa Laguna", "Simulez le rendement d’une villa, comparez le prix d’acquisition avec et sans mobilier et consultez les étapes du projet."],
    en: ["Bali villa investment in Nusa Lembongan | Desa Laguna", "Model rental returns on a villa, compare acquisition costs with or without furniture and review the Phase 3 purchase process."],
  },
  "/track-record": {
    fr: ["Résultats locatifs de la phase 1 | Desa Laguna", "Consultez les premiers résultats locatifs de la phase 1 et la période d’exploitation concernée."],
    en: ["Phase 1 rental track record | Desa Laguna", "Review initial Phase 1 rental occupancy and the operating period behind it."],
  },
  "/about": {
    fr: ["Le projet et le dossier d’acquisition | Desa Laguna", "Découvrez le projet Desa Laguna, ses étapes et les documents à examiner avant une acquisition à Nusa Lembongan."],
    en: ["The project and purchase documents | Desa Laguna", "Learn about Desa Laguna and the documents to review before buying a villa in Nusa Lembongan."],
  },
  "/faq": {
    fr: ["Questions sur le bail, l’achat et la location | Desa Laguna", "Consultez les réponses sur le leasehold, la construction, l’acquisition et la gestion locative à Desa Laguna."],
    en: ["Leasehold, buying and rental FAQ | Desa Laguna", "Find answers about leasehold, construction, acquisition and rental management at Desa Laguna."],
  },
  "/reserver": {
    fr: ["Réserver une visite privée | Desa Laguna", "Prenez rendez-vous pour découvrir le domaine et les villas à Mushroom Bay, Nusa Lembongan."],
    en: ["Book a private villa viewing | Desa Laguna", "Arrange a private viewing of the Desa Laguna estate and villas near Mushroom Bay, Nusa Lembongan."],
  },
  "/brochure": {
    fr: ["Demander le dossier investisseur | Desa Laguna", "Recevez les informations sur les villas, les disponibilités et le processus d’acquisition de la phase 3."],
    en: ["Request the investment brochure | Desa Laguna", "Request information on Phase 3 villas, availability and the steps to purchase at Desa Laguna."],
  },
  "/australia": {
    fr: ["Acheter une villa à Bali depuis l’Australie | Desa Laguna", "Découvrez les villas de Desa Laguna à Nusa Lembongan, les prix indicatifs en AUD et les scénarios locatifs."],
    en: ["Bali villa investment for Australians | Desa Laguna", "Explore private pool villas in Nusa Lembongan, indicative AUD pricing and rental scenarios for Australian buyers."],
  },
};

export function pageUrl(path, lang) {
  const languageParam = lang === "fr" ? "?lang=fr" : lang === "id" && LEGAL_DOCUMENTS[path] ? "?docLang=id" : "";
  return `${SITE_ORIGIN}${path}${languageParam}`;
}

export const indexablePaths = [...Object.keys(pages), ...Object.keys(LEGAL_DOCUMENTS)];

export function pageLanguages(path) {
  return LEGAL_DOCUMENTS[path] ? LEGAL_LANGUAGES.map(({ code }) => code) : ["en", "fr"];
}

export function pageHead(path, lang) {
  const languages = pageLanguages(path);
  const language = languages.includes(lang) ? lang : "en";
  const legal = LEGAL_DOCUMENTS[path];
  const [title, description] = legal
    ? [`${legal.labels[language]} | Desa Laguna`, legal.descriptions[language]]
    : pages[path][language];
  const canonical = pageUrl(path, language);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
    ],
    links: [
      { rel: "canonical", href: canonical },
      ...languages.map((code) => ({ rel: "alternate", hrefLang: code, href: pageUrl(path, code) })),
      { rel: "alternate", hrefLang: "x-default", href: pageUrl(path, "en") },
    ],
  };
}
