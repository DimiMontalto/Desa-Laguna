import { createFileRoute } from "@tanstack/react-router";
import BayHero from "@/components/bay/BayHero";
import BayGallery from "@/components/bay/BayGallery";
import BayOpportunity from "@/components/bay/BayOpportunity";
import BayComplex from "@/components/bay/BayComplex";
import BayView from "@/components/bay/BayView";
import Phase1Performance from "@/components/site/Phase1Performance";
import BayContact from "@/components/bay/BayContact";
import NextSteps from "@/components/site/NextSteps";
import { useLang } from "@/lib/i18n";

import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/")({
  head: ({ match }) => pageHead("/", match.search.lang),
  component: MushroomBayPage,
});

function MushroomBayPage() {
  const { t } = useLang();

  return (
    <>
      <BayHero />
      <Phase1Performance />
      <BayOpportunity />
      <BayGallery />
      <BayComplex />
      <BayView />
      <NextSteps
        eyebrow={t("Continuer la visite", "Continue the visit")}
        title={t("La villa, le domaine, les réponses.", "The villa, the estate, the answers.")}
        items={[
          {
            eyebrow: t("La villa · Phase 3", "The villa · Phase 3"),
            title: t("Drift, Pearl, Azure, Breeze, Wave", "Drift, Pearl, Azure, Breeze, Wave"),
            text: t(
              "Deux chambres et piscine privée, 297 000 USD hors mobilier et frais d’acquisition.",
              "Two bedrooms and a private pool, USD 297,000 excluding furnishing and acquisition costs."
            ),
            cta: t("Voir la villa", "See the villa"),
            to: "/villas",
          },
          {
            eyebrow: t("Le complexe", "The complex"),
            title: t("Padel, pétanque, lounge", "Padel, pétanque, lounge"),
            text: t(
              "Les espaces partagés réservés aux résidents.",
              "Shared facilities reserved for residents."
            ),
            cta: t("Visiter le complexe", "Visit the complex"),
            to: "/complexe",
          },
          {
            eyebrow: t("60 questions", "60 questions"),
            title: t("Le projet, sans détour", "The project, plainly"),
            text: t(
              "Bail foncier, paiements, construction, location et revente.",
              "Land lease, payments, construction, letting and resale."
            ),
            cta: t("Lire la FAQ", "Read the FAQ"),
            to: "/faq",
          },
        ]}
      />
      <BayContact />
    </>
  );
}