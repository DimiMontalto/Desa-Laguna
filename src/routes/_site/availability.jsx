import { createFileRoute } from "@tanstack/react-router";
import Units from "@/components/site/Units";
import MasterPlan from "@/components/site/MasterPlan";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/availability")({
  head: ({ match }) => pageHead("/availability", match.search.lang),
  component: AvailabilityPage,
});

function AvailabilityPage() {
  const { t } = useLang();

  return (
    <>
      <section className="bg-bay-lagoon py-12 text-bay-sand sm:py-16">
        <div className="container-x">
          <p className="bay-eyebrow">Desa Laguna · Phase 3</p>
          <h1 className="bay-display mt-4 text-[clamp(2.75rem,6vw,5rem)]">{t("Disponibilités", "Villa availability")}</h1>
        </div>
      </section>
      <Units />
      <MasterPlan />
    </>
  );
}
