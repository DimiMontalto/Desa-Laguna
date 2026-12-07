import { useLang } from "@/lib/i18n";
import { PHASE3_COUNT, PHASE3_OPTION_COUNT } from "@/lib/villas";

export default function StatBand() {
  const { t } = useLang();

  const stats = [
    {
      value: String(PHASE3_COUNT),
      label: t(
        `villas, dont ${PHASE3_OPTION_COUNT} sous option`,
        `villas, ${PHASE3_OPTION_COUNT} under option`
      ),
      note: t("phase 3", "phase 3"),
    },
    {
      value: t("297 000 $", "$297,000"),
      label: t("prix fixe", "fixed price"),
      note: t("Hors mobilier et frais d’acquisition", "Excludes furnishing and acquisition costs"),
    },
    { value: "18", label: t("mois de construction", "months to build"), note: t("clé en main", "turnkey") },
    {
      value: t("14,7 %", "14.7%"),
      label: t("ROI annuel", "annual ROI"),
      note: t("scénario 90 %", "90% scenario"),
    },
  ];

  return (
    <section className="border-y border-border bg-card">
      <div className="container-x grid grid-cols-2 gap-y-8 py-10 sm:py-12 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="px-1 lg:border-l lg:border-border lg:px-8 lg:first:border-l-0 lg:first:pl-0">
            <p className="num text-[clamp(2rem,3.4vw,2.9rem)] leading-none">{stat.value}</p>
            <p className="mt-3 text-[13px] text-foreground">{stat.label}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{stat.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}