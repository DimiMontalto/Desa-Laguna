import { createFileRoute, Link } from "@tanstack/react-router";
import Hero from "@/components/site/Hero";
import StatBand from "@/components/site/StatBand";
import EditorialBand from "@/components/site/EditorialBand";
import Domain from "@/components/site/Domain";
import Location from "@/components/site/Location";
import VillaShowcase from "@/components/site/VillaShowcase";
import VillaPlans from "@/components/site/VillaPlans";
import ComplimentaryNights from "@/components/site/ComplimentaryNights";
import Amenities from "@/components/site/Amenities";
import Gallery from "@/components/site/Gallery";
import Partners from "@/components/site/Partners";
import ContactCta from "@/components/site/ContactCta";
import NextSteps from "@/components/site/NextSteps";
import { useLang } from "@/lib/i18n";

import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/villas")({
  head: ({ match }) => pageHead("/villas", match.search.lang),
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
      <section id="parcelles" className="scroll-mt-32 border-y border-border bg-card py-10 sm:py-14">
        <span id="plan" className="scroll-mt-32" />
        <div className="container-x flex flex-wrap items-center justify-between gap-4">
          <h2 className="h3">{t("Plans et disponibilité des villas", "Villa plans and availability")}</h2>
          <Link to="/availability" className="inline-flex min-h-11 items-center rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-foreground">
            {t("Consulter les disponibilités", "Check availability")}
          </Link>
        </div>
      </section>
      <Domain />
      <Location />
      <section id="investissement" className="scroll-mt-32 border-y border-border bg-card py-10 sm:py-14">
        <span id="simulateur" className="scroll-mt-32" />
        <span id="achat" className="scroll-mt-32" />
        <div className="container-x flex flex-wrap items-center justify-between gap-4">
          <h2 className="h3">{t("Prix et rendement locatif", "Pricing and rental returns")}</h2>
          <Link to="/investment" className="inline-flex min-h-11 items-center rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-foreground">
            {t("Étudier l’investissement", "Explore the investment")}
          </Link>
        </div>
      </section>
      <ComplimentaryNights />
      <Amenities />
      <Gallery />
      <Partners />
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
            to: "/availability",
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