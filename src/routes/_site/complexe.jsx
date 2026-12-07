import { createFileRoute } from "@tanstack/react-router";
import ComplexIntro from "@/components/complex/ComplexIntro";
import ComplexPhases from "@/components/complex/ComplexPhases";
import ComplexPlan from "@/components/complex/ComplexPlan";
import ComplexFacilities from "@/components/complex/ComplexFacilities";
import ComplexAccess from "@/components/complex/ComplexAccess";
import NextSteps from "@/components/site/NextSteps";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/_site/complexe")({
  head: () => ({
    meta: [
      { title: "Le complexe — padel, pétanque et espaces résidents | Desa Laguna" },
      {
        name: "description",
        content:
          "Padel, pétanque, jardin, lounge et barbecue : les espaces partagés de Desa Laguna, à Nusa Lembongan, strictement réservés aux résidents.",
      },
    ],
  }),
  component: ComplexePage,
});

function ComplexePage() {
  const { t } = useLang();

  return (
    <>
      <ComplexIntro />
      <ComplexPhases />
      <ComplexPlan />
      <ComplexFacilities />
      <ComplexAccess />
      <NextSteps
        eyebrow={t("Continuer", "Continue")}
        title={t("La villa, les disponibilités, la FAQ.", "The villa, availability, the FAQ.")}
        items={[
          {
            eyebrow: t("La villa", "The villa"),
            title: t("Deux chambres, un bassin privé", "Two bedrooms, a private pool"),
            text: t(
              "Le plan, les matériaux et le prix et les inclusions de la phase 3.",
              "The plan, the materials and the price and inclusions for Phase 3."
            ),
            cta: t("Voir la villa", "See the villa"),
            to: "/villas",
          },
          {
            eyebrow: t("Les 5 dernières", "The last 5"),
            title: t("Disponibilités de la phase 3", "Phase 3 availability"),
            text: t(
              "Villas 11 à 15 : statut, prix et réservation en ligne.",
              "Villas 11 to 15: status, price and online reservation."
            ),
            cta: t("Voir les disponibilités", "See availability"),
            to: "/villas",
            hash: "parcelles",
          },
          {
            eyebrow: t("Avant de décider", "Before deciding"),
            title: t("Vos questions, nos réponses", "Your questions, answered"),
            text: t(
              "Soixante réponses sur le leasehold, la construction et la location.",
              "Sixty answers on the leasehold, construction and renting."
            ),
            cta: t("Lire la FAQ", "Read the FAQ"),
            to: "/faq",
          },
        ]}
      />
    </>
  );
}