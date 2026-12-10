import { createCurrencyView, formatMarketRateDate, marketRate } from "@/lib/currency";
import { useLang } from "@/lib/i18n";

export default function IndicativePrice({ rates, usd, currency }) {
  const { isEn, t } = useLang();
  if (currency === "USD" || !rates?.date || !marketRate(currency, rates)) return null;

  const view = createCurrencyView(currency, rates, isEn);
  const amount = view.format(usd);
  const date = formatMarketRateDate(rates.date, view.locale);

  return (
    <p className="text-sm leading-relaxed">
      <span className="font-semibold">{t(`Environ ${amount}`, `Approx. ${amount}`)}</span>
      {t(
        ` · Taux de référence de la BCE du ${date}. Prix contractuel en USD.`,
        ` · ECB reference rate on ${date}. Contract price in USD.`
      )}
    </p>
  );
}
