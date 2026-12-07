import { createFileRoute } from "@tanstack/react-router";
import BayHero from "@/components/bay/BayHero";
import BayGallery from "@/components/bay/BayGallery";
import BayOpportunity from "@/components/bay/BayOpportunity";
import BayComplex from "@/components/bay/BayComplex";
import BayView from "@/components/bay/BayView";
import BayRecognition from "@/components/bay/BayRecognition";
import BayContact from "@/components/bay/BayContact";
import NextSteps from "@/components/site/NextSteps";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Desa Laguna — Investir dans une villa à Mushroom Bay" },
      {
        name: "description",
        content:
          "Desa Laguna, complexe tropical de luxe de quinze villas à une minute à pied de Mushroom Bay par un chemin privé, Nusa Lembongan : bassin privé, padel, jardins tropicaux et accès réservé aux résidents. Phase 3, 297 000 USD hors mobilier et frais d’acquisition, construction prévue en 18 mois.",
      },
      { property: "og:title", content: "Desa Laguna — Mushroom Bay, Nusa Lembongan" },
      {
        property: "og:description",
        content:
          "La baie, juste en face : quinze villas seulement, à une minute à pied du sable de Mushroom Bay par un chemin privé.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: MushroomBayPage,
});

function MushroomBayPage() {
  const { t } = useLang();

  return (
    <>
      <BayHero />
      <BayOpportunity />
      <BayGallery />
      <BayComplex />
      <BayView />
      <BayRecognition />
      <NextSteps
        eyebrow={t("Continuer la visite", "Continue the visit")}
        title={t("La villa, le domaine, les réponses.", "The villa, the estate, the answers.")}
        items={[
          {
            eyebrow: t("La villa · Phase 3", "The villa · Phase 3"),
            title: t("Drift, Pearl, Azure, Breeze, Wave", "Drift, Pearl, Azure, Breeze, Wave"),
            text: t(
              "Deux chambres, bassin privé, 297 000 USD hors mobilier et frais d’acquisition, livraison en 18 mois.",
              "Two bedrooms, private pool, USD 297,000 excluding furnishing and acquisition costs, delivered in 18 months."
            ),
            cta: t("Voir la villa", "See the villa"),
            to: "/villas",
          },
          {
            eyebrow: t("Le complexe", "The complex"),
            title: t("Padel, pétanque, lounge", "Padel, pétanque, lounge"),
            text: t(
              "Les espaces partagés, réservés aux résidents, à deux minutes de chaque porte.",
              "The shared spaces, reserved for residents, two minutes from every door."
            ),
            cta: t("Visiter le complexe", "Visit the complex"),
            to: "/complexe",
          },
          {
            eyebrow: t("60 questions", "60 questions"),
            title: t("Le projet, sans détour", "The project, plainly"),
            text: t(
              "Leasehold jusqu'en 2067, sécurisation des paiements, construction, location et revente.",
              "Leasehold through 2067, payment security, construction, renting and resale."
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