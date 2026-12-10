const ECB_DAILY_RATES = "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml";
const MAX_RATE_AGE = 7 * 24 * 60 * 60 * 1000;
const REFRESH_INTERVAL = 4 * 60 * 60 * 1000;
const RETRY_INTERVAL = 5 * 60 * 1000;

// ECB daily reference rates retrieved on 10 December 2026. The same expiry
// check applies to this snapshot and to rates fetched at runtime.
const ECB_SNAPSHOT = {
  date: "2026-12-09",
  euroRates: { USD: 1.0880, AUD: 1.6507, GBP: 0.83390, SGD: 1.4064 },
};

let cachedRates = null;
let nextRefresh = 0;

function isCurrentRateDate(date, now) {
  const timestamp = Date.parse(`${date}T00:00:00Z`);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().startsWith(`${date}T`)
    && timestamp <= now && now - timestamp <= MAX_RATE_AGE;
}

function ratesFromEuro(date, euroRates, now) {
  const { USD, AUD, GBP, SGD } = euroRates;
  if (!isCurrentRateDate(date, now) || ![USD, AUD, GBP, SGD].every((rate) => Number.isFinite(rate) && rate > 0)) {
    return null;
  }

  return { date, usdToAud: AUD / USD, usdToEur: 1 / USD, usdToGbp: GBP / USD, usdToSgd: SGD / USD };
}

export function parseEuroReferenceRates(xml, now = Date.now()) {
  const date = xml.match(/\btime=['"](\d{4}-\d{2}-\d{2})['"]/u)?.[1];
  const euroRates = {};
  for (const [cube] of xml.matchAll(/<Cube\b[^>]*\/>/gu)) {
    const currency = cube.match(/\bcurrency=['"](USD|AUD|GBP|SGD)['"]/u)?.[1];
    if (!currency) continue;
    euroRates[currency] = Number(cube.match(/\brate=['"](\d+(?:\.\d+)?)['"]/u)?.[1]);
  }

  return ratesFromEuro(date, euroRates, now);
}

export async function loadEuroReferenceRates() {
  const now = Date.now();
  if (now >= nextRefresh) {
    let fresh = null;
    try {
      const response = await fetch(ECB_DAILY_RATES, { signal: AbortSignal.timeout(1800) });
      if (response.ok) fresh = parseEuroReferenceRates(await response.text());
    } catch {
      // Local and hosted environments may be unable to reach the source.
    }
    if (fresh) cachedRates = fresh;
    nextRefresh = Date.now() + (fresh ? REFRESH_INTERVAL : RETRY_INTERVAL);
  }

  if (cachedRates && isCurrentRateDate(cachedRates.date, now)) {
    return cachedRates;
  }
  return ratesFromEuro(ECB_SNAPSHOT.date, ECB_SNAPSHOT.euroRates, now);
}
