import { useState } from "react";
import SectionHead from "@/components/site/SectionHead";
import CalcCurrencyInput from "@/components/site/investment/CalcCurrencyInput";
import CalcSlider from "@/components/site/investment/CalcSlider";
import CalcFixedRow from "@/components/site/investment/CalcFixedRow";
import ChannelPicker from "@/components/site/investment/ChannelPicker";
import InvestmentResults from "@/components/site/investment/InvestmentResults";
import InvestmentScenarios from "@/components/site/investment/InvestmentScenarios";
import { createCurrencyView } from "@/lib/currency";
import { useLang } from "@/lib/i18n";
import { BUILD_DURATION_MONTHS } from "@/lib/paymentSchedule";
import {
  computeModel,
  currentMonth,
  DEFAULT_INPUTS,
  LEASEHOLD_END_MONTH,
  OPEX_REF_OCCUPANCY,
  pct,
} from "@/lib/roi";
import { PHASE3_BUILD_START } from "@/lib/villas";

const MIN_NIGHTLY_RATE = 100;
const MAX_NIGHTLY_RATE = 800;

export default function InvestmentCalculator({ currencyView, currencyControls }) {
  const { t, isEn } = useLang();
  const display = currencyView ?? createCurrencyView("USD", undefined, isEn);
  const [inputs, setInputs] = useState(() => ({ ...DEFAULT_INPUTS, startMonth: currentMonth() }));
  const model = computeModel(inputs);
  const maxYears = Math.ceil(model.availableMonths / 12);
  const currencyInputKey = `${display.currency}:${display.locale}:${display.rate}`;
  const nightlyLabel = t("Tarif moyen par nuit", "Average nightly rate");
  const feesLabel = t("Frais d’acquisition et de notaire", "Acquisition and notary fees");

  const set = (key) => (value) => setInputs((prev) => ({ ...prev, [key]: value }));
  const setChannel = (channel) =>
    setInputs((prev) => ({ ...prev, channel: channel.id, otaPct: channel.pct }));

  return (
    <section id="simulateur" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <SectionHead
          title={t("Simulateur de rendement locatif", "Rental return calculator")}
          intro={t(
            "Ajustez l’occupation, le tarif et vos coûts. Le simulateur estime le rendement de la première année et les flux depuis le premier versement.",
            "Adjust occupancy, the nightly rate and your costs. The calculator estimates first-year returns and cash flow from the first payment."
          )}
        />
        {currencyControls && <div className="mt-6">{currencyControls}</div>}

        <div className="mt-10 grid min-w-0 gap-6 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="min-w-0 rounded-[12px] border border-border bg-card p-4 sm:p-8">
            <h3 className="eyebrow">{t("Vos hypothèses", "Your assumptions")}</h3>

            <div className="mt-7 space-y-6">
              <CalcSlider
                label={t("Taux d’occupation", "Occupancy rate")}
                value={inputs.occupancy}
                min={30}
                max={100}
                suffix=" %"
                onChange={set("occupancy")}
              />
              <CalcSlider
                label={nightlyLabel}
                value={inputs.rate}
                min={MIN_NIGHTLY_RATE}
                max={MAX_NIGHTLY_RATE}
                step="any"
                valueText={display.format(inputs.rate, 2)}
                valueControl={(
                  <CalcCurrencyInput
                    key={currencyInputKey}
                    currencyView={display}
                    label={nightlyLabel}
                    value={inputs.rate}
                    min={MIN_NIGHTLY_RATE}
                    max={MAX_NIGHTLY_RATE}
                    onChange={set("rate")}
                    className="w-28 max-w-[45%] shrink-0 sm:w-32"
                  />
                )}
                onChange={set("rate")}
              />
              <ChannelPicker
                label={t("Plateforme principale", "Main booking platform")}
                value={{ id: inputs.channel, pct: inputs.otaPct }}
                onChange={setChannel}
                isEn={isEn}
              />
              <CalcSlider
                label={t("Part des réservations via la plateforme", "Share of bookings via the platform")}
                value={model.otaSharePct}
                min={0}
                max={100}
                disabled={inputs.channel === "direct"}
                suffix=" %"
                onChange={set("otaSharePct")}
              />

              <div className="space-y-3">
                <CalcFixedRow
                  label={t("Charges d’exploitation annuelles", "Annual operating costs")}
                  value={display.format(model.opex)}
                  note={t(
                    `Base : ${display.format(inputs.opex)} à ${pct(OPEX_REF_OCCUPANCY, isEn, 0)} d’occupation. ${pct(100 - inputs.opexVariablePct, isEn, 0)} de charges fixes, ${pct(inputs.opexVariablePct, isEn, 0)} de charges variables (ménage, eau, électricité et consommables). Montant ajusté automatiquement à votre taux d’occupation de ${pct(inputs.occupancy, isEn, 0)}.`,
                    `Baseline: ${display.format(inputs.opex)} at ${pct(OPEX_REF_OCCUPANCY, isEn, 0)} occupancy. ${pct(100 - inputs.opexVariablePct, isEn, 0)} fixed costs, ${pct(inputs.opexVariablePct, isEn, 0)} variable costs (housekeeping, water, electricity and supplies). Automatically adjusted to your ${pct(inputs.occupancy, isEn, 0)} occupancy rate.`
                  )}
                />
                <CalcFixedRow
                  label={t("Commission de gestion estimée", "Estimated management fee")}
                  value={pct(inputs.mgmtPct, isEn, 0)}
                  note={t("Hypothèse calculée sur les revenus bruts.", "Assumption applied to gross revenue.")}
                />
                <CalcFixedRow
                  label={t("Taxe locative estimée", "Estimated rental tax")}
                  value={pct(inputs.taxPct, isEn, 0)}
                  note={t("Assiette et taux simulés à confirmer.", "Illustrative tax base and rate, subject to confirmation.")}
                />
              </div>

              <CalcSlider
                label={t("Provision pour renouvellement et rénovation", "Replacement and renovation reserve")}
                value={inputs.renovationPct}
                min={0}
                max={20}
                step={0.5}
                suffix={t(" % du CA", "% of revenue")}
                onChange={set("renovationPct")}
              />
              <CalcSlider
                label={t("Croissance annuelle des tarifs", "Annual rate growth")}
                value={inputs.growthPct}
                min={0}
                max={6}
                step={0.5}
                suffix=" %"
                onChange={set("growthPct")}
              />
              <CalcSlider
                label={t("Hausse annuelle des charges d’exploitation", "Annual increase in operating costs")}
                value={inputs.costGrowthPct}
                min={0}
                max={10}
                step={0.5}
                suffix=" %"
                onChange={set("costGrowthPct")}
              />
              <label className="block">
                <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {t("Mois du premier versement simulé", "Simulated first payment month")}
                </span>
                <input
                  type="month"
                  value={inputs.startMonth}
                  max={LEASEHOLD_END_MONTH}
                  onChange={(event) => set("startMonth")(event.target.value)}
                  className="mt-2 w-full rounded-[3px] border border-border bg-background px-3 py-2 text-sm"
                />
              </label>
              <CalcSlider
                label={t("Horizon locatif souhaité", "Requested rental projection")}
                value={Math.min(inputs.years, maxYears)}
                min={Math.min(1, maxYears)}
                max={maxYears}
                disabled={maxYears <= 1}
                suffix={t(" ans", " yrs")}
                onChange={set("years")}
              />
              <p className="text-xs leading-relaxed text-muted-foreground">
                {t(
                  `Le calendrier part d’un début de chantier estimé en ${PHASE3_BUILD_START.fr} et de ${BUILD_DURATION_MONTHS} mois de construction. Pour le calcul, les versements suivent un échéancier indicatif et la location s’arrête au début d’août 2067, sous réserve de la date contractuelle.`,
                  `The projection assumes construction starts no earlier than ${PHASE3_BUILD_START.en} and takes ${BUILD_DURATION_MONTHS} months. Payments follow an illustrative schedule and rental income ends at the start of August 2067, subject to the contractual expiry date.`
                )}
              </p>
            </div>

            <div className="mt-6 space-y-5 border-t border-border pt-6">
              <label className="flex cursor-pointer items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground">
                  {t(
                    `Inclure le mobilier (${display.format(inputs.furnishing)})`,
                    `Include furnishing (${display.format(inputs.furnishing)})`
                  )}
                </span>
                <input
                  type="checkbox"
                  checked={inputs.includeFurnishing}
                  onChange={(event) => set("includeFurnishing")(event.target.checked)}
                  className="h-4 w-4 accent-primary"
                />
              </label>
              <label className="block">
                <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {feesLabel}
                </span>
                <CalcCurrencyInput
                  key={currencyInputKey}
                  currencyView={display}
                  label={feesLabel}
                  value={inputs.acquisitionFees}
                  onChange={set("acquisitionFees")}
                  className="mt-2"
                />
              </label>
            </div>
          </div>

          <InvestmentResults model={model} inputs={inputs} isEn={isEn} t={t} currencyView={display} />
        </div>

        <InvestmentScenarios inputs={inputs} model={model} isEn={isEn} t={t} currencyView={display} />
      </div>
    </section>
  );
}
