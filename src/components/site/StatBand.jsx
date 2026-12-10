import { useLang } from "@/lib/i18n";
import { BUILD_DURATION_MONTHS } from "@/lib/paymentSchedule";
import { PHASE3_AVAILABLE_COUNT, PHASE3_BUILD_START, PHASE3_COUNT, PHASE3_OPTION_COUNT } from "@/lib/villas";

export default function StatBand() {
  const { t } = useLang();

  const stats = [
    {
      value: String(PHASE3_AVAILABLE_COUNT),
      label: t("Villas disponibles · phase 3", "Available villas · Phase 3"),
      note: t(
        `${PHASE3_OPTION_COUNT} sous option sur ${PHASE3_COUNT} villas`,
        `${PHASE3_OPTION_COUNT} of ${PHASE3_COUNT} villas under option`
      ),
    },
    {
      value: t("297 000 $", "$297,000"),
      label: t("Prix d’acquisition", "Purchase price"),
      note: t("Hors mobilier et frais d’acquisition", "Excludes furnishing and acquisition costs"),
    },
    {
      value: t(`Environ ${BUILD_DURATION_MONTHS} mois`, `About ${BUILD_DURATION_MONTHS} months`),
      label: t("Durée de construction estimée", "Estimated construction timeline"),
      note: t(`Démarrage prévu en ${PHASE3_BUILD_START.fr}`, `Target start in ${PHASE3_BUILD_START.en}`),
    },
  ];

  return (
    <section className="border-y border-border bg-card">
      <div className="container-x grid gap-6 py-10 sm:grid-cols-3 sm:py-12">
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
