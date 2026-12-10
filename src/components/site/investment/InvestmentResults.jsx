import { formatYears, pct } from "@/lib/roi";

export default function InvestmentResults({ model, inputs, isEn, t, currencyView }) {
  const notReached = t("Non atteint sur la période", "Not reached in this period");
  const tiles = [
    {
      label: t("ROI annuel estimé", "Estimated annual ROI"),
      value: pct(model.roi, isEn),
      note: t("Revenu net de la première année / capital investi", "First-year net income divided by capital invested"),
    },
    {
      label: t("TRI annualisé", "Annualised IRR"),
      value: model.irr === null ? "—" : pct(model.irr * 100, isEn),
      note: t("Flux mensuels depuis le premier versement", "Monthly cash flow from the first payment"),
    },
    {
      label: t("Multiple net cumulé", "Cumulative net multiple"),
      value: model.totalReturn === null ? "—" : `${(model.totalReturn / 100).toLocaleString(isEn ? "en-US" : "fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}×`,
      amount: model.totalReturn === null ? null : currencyView.format(model.totalReturn * model.invested / 100),
      note: t("Gain net rapporté au capital investi, hors revente", "Net gain relative to invested capital, excluding resale"),
    },
  ];

  const lines = [
    { label: t("Revenus bruts", "Gross revenue"), value: model.gross },
    {
      label: t(
        `Commissions des plateformes (${pct(inputs.otaPct, isEn, 0)} sur ${pct(model.otaSharePct, isEn, 0)} des revenus)`,
        `Platform fees (${pct(inputs.otaPct, isEn, 0)} on ${pct(model.otaSharePct, isEn, 0)} of revenue)`
      ),
      value: -model.ota,
    },
    {
      label: t(`Gestion locative (${pct(inputs.mgmtPct, isEn, 0)})`, `Rental management (${pct(inputs.mgmtPct, isEn, 0)})`),
      value: -model.management,
    },
    {
      label: t(`Taxe locative estimée (${pct(inputs.taxPct, isEn, 0)})`, `Estimated rental tax (${pct(inputs.taxPct, isEn, 0)})`),
      value: -model.tax,
    },
    { label: t("Charges d’exploitation", "Operating costs"), value: -model.opex },
    { label: t("Provision de rénovation", "Renovation reserve"), value: -model.renovation },
  ];

  return (
    <div className="min-w-0 space-y-6">
      <div className="rounded-[12px] bg-primary p-4 text-primary-foreground sm:p-8">
        <h3 className="eyebrow text-primary-foreground">{t("Résultats de la simulation", "Simulation results")}</h3>

        <dl className="mt-6 grid gap-5 sm:grid-cols-3">
          {tiles.map((tile) => (
            <div key={tile.label} className="flex min-w-0 flex-col">
              <dt className="order-2 mt-2 text-[10px] uppercase tracking-[0.16em]">{tile.label}</dt>
              <dd className="num order-1 text-[clamp(1.5rem,2.6vw,2.2rem)] leading-none text-secondary">
                {tile.value}
              </dd>
              {tile.amount != null && (
                <dd className="num order-3 mt-2 text-[clamp(1rem,1.6vw,1.35rem)] break-words leading-tight text-secondary">
                  {tile.amount}
                </dd>
              )}
              <dd className="order-4 mt-1 text-[11px] leading-normal text-primary-foreground/75">{tile.note}</dd>
            </div>
          ))}
        </dl>

        <dl className="mt-6 grid gap-3 border-t border-primary-foreground/20 pt-5">
          <div className="flex items-baseline justify-between gap-2 sm:gap-4">
            <dt className="text-xs text-primary-foreground/80">{t("Capital investi", "Capital invested")}</dt>
            <dd className="num shrink-0 whitespace-nowrap text-right text-sm">{currencyView.format(model.invested)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-2 sm:gap-4">
            <dt className="text-xs text-primary-foreground/80">
              {t("Récupération depuis le premier versement", "Payback from the first payment")}
            </dt>
            <dd className="num text-right text-sm">
              {model.projectPayback === null ? notReached : formatYears(model.projectPayback, isEn)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-2 sm:gap-4">
            <dt className="text-xs text-primary-foreground/80">
              {t("Récupération simple après mise en location", "Simple payback after letting starts")}
            </dt>
            <dd className="num text-right text-sm">{model.payback === null ? "—" : formatYears(model.payback, isEn)}</dd>
          </div>
        </dl>
      </div>

      <div className="rounded-[12px] border border-border bg-card p-4 sm:p-8">
        <h3 className="eyebrow">
          {t(`Première année locative · ${model.nights} nuits`, `First rental year · ${model.nights} nights`)}
        </h3>
        <dl className="mt-5">
          {lines.map(({ label, value }) => (
            <div key={label} className="flex items-baseline justify-between gap-2 sm:gap-4 border-b border-border py-2.5">
              <dt className="text-[13px] text-muted-foreground">{label}</dt>
              <dd className="num shrink-0 whitespace-nowrap text-right text-[13.5px]">{currencyView.format(value)}</dd>
            </div>
          ))}
          <div className="flex items-baseline justify-between gap-2 sm:gap-4 pt-4">
            <dt className="text-sm">{t("Revenu net d’exploitation estimé", "Estimated net operating income")}</dt>
            <dd className="num shrink-0 whitespace-nowrap text-lg">{currencyView.format(model.net)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          {t(
            "Montants calculés pour une année locative complète, avant fiscalité personnelle. Le régime fiscal applicable et le périmètre des charges couvertes par le gestionnaire restent à confirmer.",
            "Figures reflect a full rental year, before personal tax. The applicable tax treatment and costs covered by the rental manager are subject to confirmation."
          )}
        </p>
      </div>
    </div>
  );
}
