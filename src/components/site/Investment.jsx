import SectionHead from "@/components/site/SectionHead";
import { createCurrencyView } from "@/lib/currency";
import { useLang } from "@/lib/i18n";
import { ACQUISITION_COSTS, DEFAULT_INPUTS, pct } from "@/lib/roi";

export default function Investment({ currencyView }) {
  const { t, isEn } = useLang();
  const { format } = currencyView ?? createCurrencyView("USD", undefined, isEn);
  const costs = [
    { label: t("Construction", "Construction"), amount: ACQUISITION_COSTS.construction },
    { label: t("Bail foncier", "Land lease"), amount: ACQUISITION_COSTS.landLease },
    { label: t("Architecte", "Architect"), amount: ACQUISITION_COSTS.architect },
    { label: t("Espaces communs", "Shared facilities"), amount: ACQUISITION_COSTS.sharedFacilities },
    { label: t("Mobilier", "Furnishing"), amount: DEFAULT_INPUTS.furnishing },
  ];

  return (
    <section id="investissement" className="scroll-mt-24 border-y border-border bg-card py-20 sm:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow={t("Phase 3", "Phase 3")}
          title={t("Investir dans une villa à Desa Laguna", "Invest in a Desa Laguna villa")}
          intro={t(
            "Consultez le coût d’acquisition, puis simulez le rendement locatif en fonction de vos hypothèses.",
            "Review the acquisition costs and model rental returns using your own assumptions."
          )}
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[12px] border border-border bg-background p-6 sm:p-8">
            <h3 className="eyebrow">{currencyView?.currency && currencyView.currency !== "USD"
              ? t("Prix de départ indicatif", "Indicative starting price")
              : t("Prix de départ", "Starting price")}</h3>
            <p className="num mt-3 text-[clamp(2rem,5vw,3rem)] leading-none">{format(DEFAULT_INPUTS.investment)}</p>
            <p className="mt-3 text-sm text-muted-foreground">
              {t("Hors mobilier, frais de notaire et autres frais d’acquisition.", "Excludes furnishing, notary fees and other acquisition costs.")}
            </p>

            <dl className="mt-7">
              {costs.map(({ label, amount }) => (
                <div key={label} className="flex items-baseline justify-between gap-4 border-b border-border py-2.5">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="num whitespace-nowrap text-sm">{format(amount)}</dd>
                </div>
              ))}
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <dt className="text-sm">{t("Budget avec mobilier", "Budget including furnishing")}</dt>
                <dd className="num whitespace-nowrap text-lg">
                  {format(DEFAULT_INPUTS.investment + DEFAULT_INPUTS.furnishing)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-[12px] bg-primary p-6 text-primary-foreground sm:p-8">
            <h3 className="eyebrow text-primary-foreground">{t("Hypothèses locatives", "Rental assumptions")}</h3>
            <dl className="mt-6 divide-y divide-primary-foreground/20">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm">{t("Occupation de référence", "Baseline occupancy")}</dt>
                <dd className="num whitespace-nowrap text-lg">{pct(DEFAULT_INPUTS.occupancy, isEn, 0)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm">{t("Tarif moyen par nuit", "Average nightly rate")}</dt>
                <dd className="num whitespace-nowrap text-lg">{format(DEFAULT_INPUTS.rate)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm">{t("Échéance indicative du bail", "Indicative leasehold expiry")}</dt>
                <dd className="num whitespace-nowrap text-lg">{t("Août 2067", "August 2067")}</dd>
              </div>
            </dl>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80">
              {t(
                "L’échéance exacte du bail et les conditions d’acquisition figurent dans la documentation contractuelle. Les projections de rendement sont indicatives et présentées avant fiscalité personnelle.",
                "The contractual documents set out the exact lease expiry and acquisition terms. Return projections are illustrative and shown before personal tax."
              )}
            </p>
            <a href="#simulateur" className="mt-6 inline-block border-b border-current pb-1 text-sm font-medium">
              {t("Simuler mon rendement", "Model my returns")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
