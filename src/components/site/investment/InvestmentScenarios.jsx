import InvestmentCurve from "@/components/site/investment/InvestmentCurve";
import { computeModel, formatYears, OCCUPANCY_SCENARIOS, pct } from "@/lib/roi";

export default function InvestmentScenarios({ inputs, model, isEn, t, currencyView }) {
  return (
    <div className="mt-6 grid min-w-0 gap-6 lg:grid-cols-2">
      <div className="min-w-0 rounded-[12px] border border-border bg-card p-4 sm:p-8">
        <h3 className="eyebrow">{t("Scénarios d’occupation", "Occupancy scenarios")}</h3>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th scope="col" className="py-2 pr-2 font-medium">{t("Occupation", "Occupancy")}</th>
                <th scope="col" className="px-2 py-2 text-right font-medium">
                  {t("Revenu net annuel", "Annual net income")}
                </th>
                <th scope="col" className="py-2 pl-2 text-right font-medium">ROI</th>
              </tr>
            </thead>
            <tbody>
              {OCCUPANCY_SCENARIOS.map(({ occupancy, fr, en }) => {
                const row = occupancy === inputs.occupancy ? model : computeModel({ ...inputs, occupancy });
                const active = occupancy === inputs.occupancy;
                return (
                  <tr
                    key={occupancy}
                    className={`border-b border-border/70 ${active ? "bg-muted/60" : ""}`}
                  >
                    <th scope="row" className="py-3 pr-2 font-normal">
                      <span className="block whitespace-nowrap text-xs text-muted-foreground">{t(fr, en)}</span>
                      <span className="num text-sm">{pct(occupancy, isEn, 0)}</span>
                    </th>
                    <td className="num whitespace-nowrap px-2 py-3 text-right text-sm">{currencyView.format(row.net)}</td>
                    <td className="num whitespace-nowrap py-3 pl-2 text-right text-sm">{pct(row.roi, isEn, 1)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
          {t(
            "L’occupation varie selon les scénarios. Les autres hypothèses restent celles que vous avez saisies.",
            "Occupancy varies by scenario. Each row uses the other assumptions you entered."
          )}
        </p>
      </div>

      <div className="min-w-0 rounded-[12px] border border-border bg-card p-4 sm:p-8">
        <h3 className="eyebrow">{t("Flux de trésorerie cumulés", "Cumulative cash flow")} ({currencyView.currency})</h3>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          {model.rentalMonths > 0
            ? t(
                `Depuis le premier versement, avec ${formatYears(model.rentalMonths / 12, isEn)} de location projetée. Le passage à zéro marque la récupération du capital.`,
                `From the first payment, with ${formatYears(model.rentalMonths / 12, isEn)} of projected letting. The break-even point is where the balance crosses zero.`
              )
            : t(
                "L’échéance du bail laisse zéro mois de mise en location dans cette simulation.",
                "The lease expiry leaves no months of rental operation in this projection."
              )}
        </p>
        <div className="mt-4">
          <InvestmentCurve series={model.series} isEn={isEn} t={t} currencyView={currencyView} />
        </div>
      </div>
    </div>
  );
}
