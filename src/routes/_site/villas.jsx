import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/site/Hero";
import StatBand from "@/components/site/StatBand";
import EditorialBand from "@/components/site/EditorialBand";
import Domain from "@/components/site/Domain";
import Location from "@/components/site/Location";
import VillaShowcase from "@/components/site/VillaShowcase";
import VillaPlans from "@/components/site/VillaPlans";
import Units from "@/components/site/Units";
import MasterPlan from "@/components/site/MasterPlan";
import Investment from "@/components/site/Investment";
import InvestmentCalculator from "@/components/site/InvestmentCalculator";
import PaymentPlan from "@/components/site/PaymentPlan";
import ComplimentaryNights from "@/components/site/ComplimentaryNights";
import Amenities from "@/components/site/Amenities";
import Gallery from "@/components/site/Gallery";
import Partners from "@/components/site/Partners";
import Faq from "@/components/site/Faq";
import ContactCta from "@/components/site/ContactCta";
import NextSteps from "@/components/site/NextSteps";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/_site/villas")({
  head: () => ({
    meta: [
      { title: "Desa Laguna — Acheter une villa de la phase 3, Nusa Lembongan" },
      {
        name: "description",
        content:
          "Cinq villas neuves, listées et disponibles pour la phase 3 de Desa Laguna, Mushroom Bay, Nusa Lembongan. Villas 2 chambres avec bassin privé, prix fixe USD 297 000 tout compris, livraison en 18 mois, leasehold 2067, accès à un espace communautaire privé. Réservez une visite privée.",
      },
      { property: "og:title", content: "Desa Laguna — Cinq villas neuves, phase 3" },
      {
        property: "og:description",
        content:
          "La nouvelle collection de Desa Laguna : 5 villas listées pour la phase 3, 2 chambres avec piscine privée à 1 minute à pied de la plage par un chemin privé. Prix fixe USD 297 000, livraison 18 mois, accès à un espace communautaire privé.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: VillasPage,
});

function VillasPage() {
  const { t } = useLang();

  return (
    <>
      <Hero />
      <StatBand />
      <EditorialBand />
      <VillaShowcase />
      <VillaPlans />
      <Units />
      <MasterPlan />
      <Domain />
      <Location />
      <Investment />
      <InvestmentCalculator />
      <PaymentPlan />
      <ComplimentaryNights />
      <Amenities />
      <Gallery />
      <Partners />
      <Faq />
      <NextSteps
        eyebrow={t("Continuer", "Continue")}
        title={t("Le plan, le complexe, la visite.", "The plan, the complex, the viewing.")}
        items={[
          {
            eyebrow: t("Le plan de la phase 3", "The phase 3 plan"),
            title: t("Cinq parcelles, cinq noms", "Five plots, five names"),
            text: t(
              "Cliquez sur une villa du plan : nom, prix et disponibilité.",
              "Click a villa on the plan: name, price and availability."
            ),
            cta: t("Ouvrir le plan", "Open the plan"),
            to: "/villas",
            hash: "plan",
          },
          {
            eyebrow: t("Le complexe", "The complex"),
            title: t("Ce que vous partagez", "What you share"),
            text: t(
              "Padel, pétanque, lounge et deux accès plage, réservés aux résidents.",
              "Padel, pétanque, lounge and two beach accesses, reserved for residents."
            ),
            cta: t("Voir le complexe", "See the complex"),
            to: "/complexe",
          },
          {
            eyebrow: t("Prochaine étape", "Next step"),
            title: t("Réserver une visite privée", "Book a private viewing"),
            text: t(
              "Une villa livrée de la phase 1 à visiter, le domaine et les plans.",
              "A delivered phase 1 villa to visit, the estate and the plans."
            ),
            cta: t("Choisir une date", "Choose a date"),
            to: "/reserver",
            search: { type: "visite" },
          },
        ]}
      />
      <ContactCta />
    </>
  );
}