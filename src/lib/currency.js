export const INVESTMENT_CURRENCIES = [
  { code: "USD", fr: "Dollar américain", en: "US dollar" },
  { code: "AUD", fr: "Dollar australien", en: "Australian dollar", rateKey: "usdToAud" },
  { code: "EUR", fr: "Euro", en: "Euro", rateKey: "usdToEur" },
  { code: "GBP", fr: "Livre sterling", en: "British pound", rateKey: "usdToGbp" },
  { code: "SGD", fr: "Dollar de Singapour", en: "Singapore dollar", rateKey: "usdToSgd" },
];

const regionalCurrencies = {
  AU: "AUD",
  GB: "GBP",
  UK: "GBP",
  SG: "SGD",
  US: "USD",
};
const euroRegions = new Set([
  "AT", "BE", "BG", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR",
  "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK",
]);

export function currencyCode(value) {
  const code = typeof value === "string" ? value.toUpperCase() : "";
  return INVESTMENT_CURRENCIES.find((currency) => currency.code === code)?.code;
}

export function normalizeMarket(value) {
  const region = typeof value === "string" ? value.toUpperCase() : "";
  return marketCurrency(region) ? region.toLowerCase() : undefined;
}

function marketCurrency(region) {
  if (euroRegions.has(region)) return "EUR";
  return Object.hasOwn(regionalCurrencies, region) ? regionalCurrencies[region] : undefined;
}

export function preferredCurrency(requested, market, locales, isEn) {
  const code = currencyCode(requested) || marketCurrency(market?.toUpperCase());
  if (code) return code;

  for (const locale of locales) {
    try {
      const currency = marketCurrency(new Intl.Locale(locale).region);
      if (currency) return currency;
    } catch {
      // Try the next language preference if the browser provided an invalid tag.
    }
  }

  return isEn ? "USD" : "EUR";
}

export function marketRate(currency, rates) {
  if (currency === "USD") return 1;
  const rateKey = INVESTMENT_CURRENCIES.find(({ code }) => code === currency)?.rateKey;
  const rate = rateKey && rates?.[rateKey];
  return Number.isFinite(rate) && rate > 0 ? rate : undefined;
}

export function formatMarketRateDate(date, locale) {
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" })
    .format(new Date(`${date}T00:00:00Z`));
}

export function createCurrencyView(requestedCurrency, rates, isEn) {
  const exchangeRate = marketRate(requestedCurrency, rates);
  const currency = exchangeRate ? requestedCurrency : "USD";
  const rate = exchangeRate ?? 1;
  const locale = isEn ? "en" : "fr";
  const formatters = new Map();

  function format(usdAmount, fractionDigits = 0) {
    if (!formatters.has(fractionDigits)) {
      formatters.set(fractionDigits, new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        currencyDisplay: "code",
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      }));
    }

    const amount = usdAmount * rate;
    return formatters.get(fractionDigits).format(amount === 0 ? 0 : amount);
  }

  return {
    currency,
    rate,
    locale,
    format,
    toDisplay: (usdAmount) => usdAmount * rate,
    toUsd: (amount) => amount / rate,
  };
}
