import { createFileRoute } from "@tanstack/react-router";
import Phase1Performance from "@/components/site/Phase1Performance";
import ComplexPhases from "@/components/complex/ComplexPhases";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/track-record")({
  head: ({ match }) => pageHead("/track-record", match.search.lang),
  component: TrackRecordPage,
});

function TrackRecordPage() {
  const { t } = useLang();
  return (
    <>
      <section className="bg-bay-lagoon py-12 text-bay-sand sm:py-16">
        <div className="container-x">
          <h1 className="bay-display text-[clamp(2.75rem,6vw,5rem)]">{t("Les réalisations de Desa Laguna", "Desa Laguna track record")}</h1>
        </div>
      </section>
      <Phase1Performance />
      <ComplexPhases />
    </>
  );
}
