const ECB_DAILY_RATES = "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml";
const MAX_RATE_AGE = 7 * 24 * 60 * 60 * 1000;
const REFRESH_INTERVAL = 4 * 60 * 60 * 1000;
const RETRY_INTERVAL = 5 * 60 * 1000;

let cachedRates = null;
let nextRefresh = 0;

export function parseEuroReferenceRates(xml, now = Date.now()) {
  const date = xml.match(/\btime=['"](\d{4}-\d{2}-\d{2})['"]/u)?.[1];
  const timestamp = date ? Date.parse(`${date}T00:00:00Z`) : NaN;
  if (!Number.isFinite(timestamp) || timestamp > now || now - timestamp > MAX_RATE_AGE) {
    return null;
  }

  const euroRates = new Map();
  for (const [cube] of xml.matchAll(/<Cube\b[^>]*\/>/gu)) {
    const currency = cube.match(/\bcurrency=['"](USD|AUD)['"]/u)?.[1];
    if (!currency) continue;
    const rate = Number(cube.match(/\brate=['"](\d+(?:\.\d+)?)['"]/u)?.[1]);
    if (Number.isFinite(rate) && rate > 0) euroRates.set(currency, rate);
  }

  const euroToUsd = euroRates.get("USD");
  const euroToAud = euroRates.get("AUD");
  if (!euroToUsd || !euroToAud) return null;

  return { date, usdToEur: 1 / euroToUsd, usdToAud: euroToAud / euroToUsd };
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

  if (!cachedRates || now - Date.parse(`${cachedRates.date}T00:00:00Z`) > MAX_RATE_AGE) {
    return null;
  }
  return cachedRates;
}
