import { money, pct } from "@/lib/roi";
import { CHANNELS } from "@/components/site/investment/ChannelPicker";

export default function InvestmentResults({ model, inputs, isEn, t }) {
  const channel = CHANNELS.find((item) => item.id === inputs.channel);
  const channelName = channel ? (isEn && channel.en ? channel.en : channel.fr || channel.name) : "OTA";

  const tiles = [
    {
      label: t("ROI annuel net", "Net annual ROI"),
      value: pct(model.roi, isEn),
      note: t("Revenu net / investissement", "Net income / investment"),
    },
    {
      label: t(`TRI sur ${inputs.years} ans`, `IRR over ${inputs.years} yrs`),
      value: model.irr === null ? "—" : pct(model.irr * 100, isEn),
      note: t("Flux nets, loyers en croissance", "Net flows, rents growing"),
    },
    {
      label: t("RRI · rendement cumulé", "RRI · cumulative return"),
      value: pct(model.totalReturn, isEn, 0),
      note: t("Sur la période, sans revente", "Over the period, no resale"),
    },
  ];

  const lines = [
    { label: t("Revenus bruts", "Gross revenue"), value: `+ ${money(model.gross, isEn)} $` },
    { label: t(`Commission ${channelName} (${inputs.otaPct} %)`, `${channelName} commission (${inputs.otaPct}%)`), value: `− ${money(model.ota, isEn)} $` },
    { label: t(`Gestion Stay (${inputs.mgmtPct} %)`, `Stay management (${inputs.mgmtPct}%)`), value: `− ${money(model.management, isEn)} $` },
    { label: t(`Taxe locative (${inputs.taxPct} %)`, `Rental tax (${inputs.taxPct}%)`), value: `− ${money(model.tax, isEn)} $` },
    { label: t("Charges d'exploitation", "Operating costs"), value: `− ${money(model.opex, isEn)} $` },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-[12px] bg-primary p-8 text-primary-foreground">
        <p className="text-[10px] uppercase tracking-[0.22em] text-primary-foreground/60">
          {t("Résultats en direct", "Live results")}
        </p>

        <div className="mt-6 grid gap-7 sm:grid-cols-3">
          {tiles.map((tile) => (
            <div key={tile.label}>
              <p className="num text-[clamp(1.7rem,2.6vw,2.2rem)] leading-none text-secondary">
                {tile.value}
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.16em]">{tile.label}</p>
              <p className="mt-1 text-[11px] leading-[1.5] text-primary-foreground/55">{tile.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-baseline gap-x-8 gap-y-2 border-t border-primary-foreground/15 pt-5">
          <p className="text-[12px] text-primary-foreground/65">
            {t("Revenu net annuel", "Annual net income")}
            <span className="num ml-2 text-[17px] text-primary-foreground">
              {money(model.net, isEn)} $
            </span>
          </p>
          <p className="text-[12px] text-primary-foreground/65">
            {t("Récupération", "Payback")}
            <span className="num ml-2 text-[17px] text-primary-foreground">
              {model.payback === null
                ? "—"
                : `${model.payback.toLocaleString(isEn ? "en-US" : "fr-FR", {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })} ${t("ans", "yrs")}`}
            </span>
          </p>
          <p className="text-[12px] text-primary-foreground/65">
            {t("Capital investi", "Capital invested")}
            <span className="num ml-2 text-[17px] text-primary-foreground">
              {money(model.invested, isEn)} $
            </span>
          </p>
        </div>
      </div>

      <div className="rounded-[12px] border border-border bg-card p-8">
        <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          {t(`Détail de l'année 1 · ${model.nights} nuits louées`, `Year 1 breakdown · ${model.nights} nights rented`)}
        </p>
        <div className="mt-5 space-y-0">
          {lines.map((line) => (
            <div
              key={line.label}
              className="flex items-baseline justify-between gap-4 border-b border-border py-2.5"
            >
              <span className="text-[13px] text-muted-foreground">{line.label}</span>
              <span className="num text-[13.5px]">{line.value}</span>
            </div>
          ))}
          <div className="flex items-baseline justify-between gap-4 pt-4">
            <span className="text-[11px] uppercase tracking-[0.18em]">
              {t("Revenu net", "Net income")}
            </span>
            <span className="num text-[18px]">{money(model.net, isEn)} $</span>
          </div>
        </div>
      </div>
    </div>
  );
}