import { formatMarketRateDate, INVESTMENT_CURRENCIES, marketRate } from "@/lib/currency";
import { useLang } from "@/lib/i18n";

export default function InvestmentCurrency({ view, requestedCurrency, rates, onChange }) {
  const { isEn, t } = useLang();
  const { currency, rate, locale } = view;
  const rateAmount = new Intl.NumberFormat(locale, { maximumFractionDigits: 6 }).format(rate);
  const missingRate = requestedCurrency !== currency;
  const hasNonUsd = INVESTMENT_CURRENCIES.some(({ code }) => code !== "USD" && marketRate(code, rates));

  return (
    <div className="flex flex-wrap items-end gap-x-5 gap-y-3">
      <div>
        <label htmlFor="investment-currency" className="block text-sm font-medium">
          {t("Devise d’affichage", "Display currency")}
        </label>
        <select
          id="investment-currency"
          value={currency}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby="investment-currency-note"
          className="mt-2 min-h-11 w-full max-w-full rounded-md border border-border bg-background px-3 text-sm sm:w-auto"
        >
          {INVESTMENT_CURRENCIES.map(({ code, fr, en }) => (
            <option key={code} value={code} disabled={!marketRate(code, rates)}>
              {code} · {isEn ? en : fr}
            </option>
          ))}
        </select>
      </div>
      <p id="investment-currency-note" role="status" className="max-w-lg text-sm leading-relaxed text-muted-foreground">
        {currency !== "USD" && rates?.date
          ? t(
              `1 USD = ${rateAmount} ${currency}. Taux de référence BCE du ${formatMarketRateDate(rates.date, locale)}. Calculs et prix contractuel en USD.`,
              `1 USD = ${rateAmount} ${currency}. ECB reference rate as of ${formatMarketRateDate(rates.date, locale)}. Calculations and contract price in USD.`
            )
          : missingRate || !hasNonUsd
            ? t(
                "Taux de change indisponible. Calculs et affichage en USD.",
                "Exchange rate unavailable. Calculations and amounts are shown in USD."
              )
            : t("Calculs et prix contractuel en USD.", "Calculations and contract price in USD.")}
      </p>
    </div>
  );
}
