import { useLang } from "@/lib/i18n";

export default function IndicativePrice({ rates, usd, currency }) {
  const { isEn, t } = useLang();
  const rate = currency === "AUD" ? rates?.usdToAud : rates?.usdToEur;
  if (!rate) return null;

  const locale = isEn ? "en-AU" : "fr-FR";
  const amount = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  }).format(Math.round(usd * rate / 1000) * 1000);
  const date = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(`${rates.date}T00:00:00Z`));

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
