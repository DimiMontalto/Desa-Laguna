import InvestmentCurve from "@/components/site/investment/InvestmentCurve";
import { computeModel, money, pct } from "@/lib/roi";

const OCCUPANCIES = [60, 70, 80, 87, 90, 100];

export default function InvestmentScenarios({ inputs, activeOccupancy, isEn, t }) {
  const model = computeModel(inputs);

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <div className="rounded-[12px] border border-border bg-card p-8">
        <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          {t("ROI et TRI selon l'occupation", "ROI and IRR by occupancy")}
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[460px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                <th className="py-2 pr-3 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {t("Occupation", "Occupancy")}
                </th>
                <th className="px-3 py-2 text-right text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {t("Net / an", "Net / yr")}
                </th>
                <th className="px-3 py-2 text-right text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  ROI
                </th>
                <th className="px-3 py-2 text-right text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  TRI
                </th>
                <th className="py-2 pl-3 text-right text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {t("Récup.", "Payback")}
                </th>
              </tr>
            </thead>
            <tbody>
              {OCCUPANCIES.map((occupancy) => {
                const row = computeModel({ ...inputs, occupancy });
                const active = occupancy === activeOccupancy;
                return (
                  <tr
                    key={occupancy}
                    className={`border-b border-border/70 ${active ? "bg-muted/60" : ""}`}
                  >
                    <td className="py-3 pr-3">
                      <span className="num text-[14px]">{occupancy} %</span>
                      {active && (
                        <span className="ml-2 text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
                          {t("votre scénario", "your scenario")}
                        </span>
                      )}
                    </td>
                    <td className="num px-3 py-3 text-right text-[13px]">{money(row.net, isEn)} $</td>
                    <td className="num px-3 py-3 text-right text-[13px]">{pct(row.roi, isEn, 1)}</td>
                    <td className="num px-3 py-3 text-right text-[13px]">
                      {row.irr === null ? "—" : pct(row.irr * 100, isEn, 1)}
                    </td>
                    <td className="num py-3 pl-3 text-right text-[13px]">
                      {row.payback === null
                        ? "—"
                        : `${row.payback.toLocaleString(isEn ? "en-US" : "fr-FR", {
                            minimumFractionDigits: 1,
                            maximumFractionDigits: 1,
                          })} ${t("ans", "yrs")}`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-[11.5px] leading-[1.65] text-muted-foreground">
          {t(
            "Chaque ligne reprend vos hypothèses de coûts, de tarif et d'horizon ; seule l'occupation change.",
            "Each row keeps your cost, rate and horizon assumptions; only occupancy changes."
          )}
        </p>
      </div>

      <div className="rounded-[12px] border border-border bg-card p-8">
        <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          {t("Revenus nets cumulés", "Cumulative net income")}
        </p>
        <p className="mt-3 text-[12.5px] leading-[1.6] text-muted-foreground">
          {t(
            `Sur ${inputs.years} ans, loyers en hausse de ${inputs.growthPct} % par an.`,
            `Over ${inputs.years} years, rents rising ${inputs.growthPct}% a year.`
          )}
        </p>
        <div className="mt-4">
          <InvestmentCurve
            series={model.series}
            invested={model.invested}
            isEn={isEn}
            t={t}
          />
        </div>
        <p className="mt-2 flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="inline-block h-px w-6 border-t border-dashed border-muted-foreground" />
          {t(
            `Investissement initial : ${money(model.invested, isEn)} $`,
            `Initial investment: $${money(model.invested, isEn)}`
          )}
        </p>
      </div>
    </div>
  );
}