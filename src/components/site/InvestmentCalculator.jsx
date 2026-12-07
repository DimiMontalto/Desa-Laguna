import { useState } from "react";
import SectionHead from "@/components/site/SectionHead";
import CalcSlider from "@/components/site/investment/CalcSlider";
import CalcFixedRow from "@/components/site/investment/CalcFixedRow";
import ChannelPicker from "@/components/site/investment/ChannelPicker";
import InvestmentResults from "@/components/site/investment/InvestmentResults";
import InvestmentScenarios from "@/components/site/investment/InvestmentScenarios";
import { useLang } from "@/lib/i18n";
import { computeModel, DEFAULT_INPUTS, money, OPEX_REF_OCCUPANCY } from "@/lib/roi";

export default function InvestmentCalculator() {
  const { t, isEn } = useLang();
  const [inputs, setInputs] = useState(DEFAULT_INPUTS);
  const model = computeModel(inputs);

  const set = (key) => (value) => setInputs((prev) => ({ ...prev, [key]: value }));
  const setChannel = (channel) =>
    setInputs((prev) => ({ ...prev, channel: channel.id, otaPct: channel.pct }));

  return (
    <section id="simulateur" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow={t("Simulateur", "Simulator")}
          title={t(
            "Faites varier l'occupation et le canal, le rendement suit.",
            "Vary occupancy and channel; the return follows."
          )}
          intro={t(
            "Réglez l'occupation, le tarif et le canal de réservation : le ROI annuel, le TRI (IRR) et le rendement cumulé se recalculent instantanément. La gestion et la fiscalité sont fixées ; les charges d'exploitation suivent l'occupation (part variable).",
            "Set occupancy, nightly rate and booking channel: net annual ROI, IRR and cumulative return recalculate instantly. Management and tax are fixed; operating costs follow occupancy through their variable share."
          )}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="rounded-[12px] border border-border bg-card p-8">
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              {t("Vos hypothèses", "Your assumptions")}
            </p>

            <div className="mt-7 space-y-6">
              <CalcSlider
                label={t("Taux d'occupation", "Occupancy rate")}
                value={inputs.occupancy}
                min={30}
                max={100}
                suffix=" %"
                onChange={set("occupancy")}
              />
              <CalcSlider
                label={t("Tarif moyen par nuit", "Average nightly rate")}
                value={inputs.rate}
                min={100}
                max={800}
                step={10}
                suffix=" $"
                onChange={set("rate")}
              />
              <ChannelPicker
                label={t("Canal de réservation", "Booking channel")}
                value={{ id: inputs.channel, pct: inputs.otaPct }}
                onChange={setChannel}
                isEn={isEn}
                hint={t(
                  "Commission appliquée par canal : Booking.com et Expedia 15 %, Airbnb 3 %, autres OTA 18 %, réservation directe 0 %.",
                  "Commission by channel: Booking.com and Expedia 15%, Airbnb 3%, other OTAs 18%, direct booking 0%."
                )}
              />

              <div className="space-y-3">
                <CalcFixedRow
                  label={t("Charges d'exploitation / an", "Annual operating costs")}
                  value={`${money(model.opex, isEn)} $`}
                  note={t(
                    `${money(inputs.opex, isEn)} $ à ${OPEX_REF_OCCUPANCY} % d'occupation · ${inputs.opexVariablePct} % variable`,
                    `$${money(inputs.opex, isEn)} at ${OPEX_REF_OCCUPANCY}% occupancy · ${inputs.opexVariablePct}% variable`
                  )}
                />
                <CalcFixedRow
                  label={t("Gestion Stay", "Stay management")}
                  value={`${inputs.mgmtPct} %`}
                  tag={t("fixe", "fixed")}
                  note={t(
                    "Pricing, accueil, ménage et reporting",
                    "Pricing, welcome, housekeeping and reporting"
                  )}
                />
                <CalcFixedRow
                  label={t("Taxe sur revenus locatifs", "Rental income tax")}
                  value={`${inputs.taxPct} %`}
                  tag={t("fixe", "fixed")}
                />
              </div>

              <CalcSlider
                label={t("Croissance annuelle des loyers", "Annual rent growth")}
                value={inputs.growthPct}
                min={0}
                max={6}
                step={0.5}
                suffix=" %"
                onChange={set("growthPct")}
              />
              <CalcSlider
                label={t("Horizon de projection", "Projection horizon")}
                value={inputs.years}
                min={5}
                max={38}
                suffix={t(" ans", " yrs")}
                onChange={set("years")}
              />
            </div>

            <label className="mt-8 flex cursor-pointer items-center justify-between gap-4 border-t border-border pt-6">
              <span className="text-[12.5px] text-muted-foreground">
                {t("Inclure l'ameublement (20 000 $)", "Include furnishing ($20,000)")}
              </span>
              <input
                type="checkbox"
                checked={inputs.includeFurnishing}
                onChange={(event) =>
                  setInputs((prev) => ({ ...prev, includeFurnishing: event.target.checked }))
                }
                className="h-4 w-4 accent-primary"
              />
            </label>

            <p className="mt-4 text-[11.5px] leading-[1.6] text-muted-foreground">
              {t(
                "Investissement de référence : USD 297 000 tout compris, hors frais d'acquisition. Modèle illustratif, aucun rendement garanti.",
                "Reference investment: USD 297,000 all inclusive, excluding acquisition fees. Illustrative model, no return guaranteed."
              )}
            </p>
          </div>

          <InvestmentResults model={model} inputs={inputs} isEn={isEn} t={t} />
        </div>

        <InvestmentScenarios
          inputs={inputs}
          activeOccupancy={inputs.occupancy}
          isEn={isEn}
          t={t}
        />
      </div>
    </section>
  );
}