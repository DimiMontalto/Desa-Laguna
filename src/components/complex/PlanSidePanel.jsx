import { Link } from "@tanstack/react-router";
import { VILLA_STATUS } from "@/components/site/VillaDetailDialog";
import { ESTATE_VILLA_COUNT, PHASE1_COUNT, PHASE2_COUNT, PHASE3_COUNT, PHASE3_OPTION_COUNT, villaName } from "@/lib/villas";
import { useLang } from "@/lib/i18n";

export default function PlanSidePanel({ villa, positionLabel }) {
  const { t, isEn } = useLang();
  const status = villa ? VILLA_STATUS[villa.status] || VILLA_STATUS.available : null;

  return (
    <div className="flex h-full min-h-[340px] flex-col justify-between rounded-[14px] bg-primary p-7 text-background sm:p-8">
      {villa ? (
        <div key={villa.n} className="plan-panel-fade">
          <p className="text-[10px] uppercase tracking-[0.22em] text-primary-foreground/80">
            {t("Villa", "Villa")} {villa.n} · Phase 3
          </p>

          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="font-heading text-[clamp(1.8rem,2.6vw,2.3rem)] font-extralight italic leading-none text-primary-foreground/60">
              {villa.n}
            </span>
            <p className="font-heading text-[clamp(1.9rem,2.8vw,2.4rem)] leading-none">
              {villaName(villa.n)}
            </p>
          </div>

          <p className="mt-4 text-[13.5px] leading-[1.6] text-background/70">{positionLabel}</p>

          <div className="mt-6 flex items-end justify-between gap-4 border-t border-background/15 pt-5">
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-background/50">
                {t("Prix fixe", "Fixed price")}
              </p>
              <p className="num mt-1.5 text-[22px] leading-none">
                {isEn ? "USD 297,000" : "USD 297 000"}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-background/25 px-3 py-1 text-[9px] uppercase tracking-[0.16em] text-background/80">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
              {isEn ? status.en : status.fr}
            </span>
          </div>

          <Link
            to="/reserver"
            search={{ type: "visite", plot: villa.n }}
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-[3px] bg-primary-foreground px-6 text-[10px] font-medium uppercase tracking-[0.16em] text-primary transition-colors hover:bg-background"
          >
            {t("Réserver cette villa", "Reserve this villa")}
          </Link>

          <p className="mt-3 text-center text-[10px] uppercase tracking-[0.14em] text-background/45">
            {t("Cliquez sur le plan pour le détail", "Click the plan for full details")}
          </p>
        </div>
      ) : (
        <div className="plan-panel-fade flex h-full flex-col justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-primary-foreground/80">
              {t("Le domaine", "The estate")}
            </p>
            <p className="mt-4 font-heading text-[clamp(1.6rem,2.4vw,2.1rem)] font-light leading-[1.1]">
              {t(`${ESTATE_VILLA_COUNT} villas en trois phases`, `${ESTATE_VILLA_COUNT} villas across three phases`)}
            </p>

            <dl className="mt-7 space-y-4">
              {[
                { label: t("Phase 1 · villas livrées et vendues", "Phase 1 · villas completed and sold"), value: PHASE1_COUNT },
                { label: t("Phase 2 · villas pour investisseurs privés", "Phase 2 · villas for private investors"), value: PHASE2_COUNT },
                {
                  label: t(
                    `Villas phase 3 · ${PHASE3_OPTION_COUNT} sous option`,
                    `Phase 3 villas · ${PHASE3_OPTION_COUNT} under option`
                  ),
                  value: String(PHASE3_COUNT),
                },
                {
                  label: t("Espaces partagés", "Shared spaces"),
                  value: t("Padel, pétanque, lounge", "Padel, pétanque, lounge"),
                },
              ].map((row) => (
                <div key={row.label} className="border-t border-background/15 pt-3">
                  <dt className="text-[9px] uppercase tracking-[0.18em] text-background/50">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-[13.5px] text-background">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="mt-6 text-[11.5px] leading-[1.6] text-background/60">
              {t(
                "Survolez une villa 11 à 15 sur le plan pour la découvrir.",
                "Hover a villa from 11 to 15 on the plan to discover it."
              )}
            </p>
            <Link
              to="/villas"
              hash="parcelles"
              className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-[3px] border border-background/30 px-6 text-[10px] font-medium uppercase tracking-[0.16em] text-background transition-colors hover:bg-background hover:text-primary"
            >
              {t("Voir les disponibilités", "See availability")}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}