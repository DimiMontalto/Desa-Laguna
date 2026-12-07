export const DEFAULT_INPUTS = {
  occupancy: 87,
  rate: 300,
  opex: 14900,
  opexVariablePct: 40,
  channel: "booking",
  otaPct: 15,
  mgmtPct: 15,
  taxPct: 10,
  growthPct: 2,
  years: 38,
  investment: 297000,
  furnishing: 20000,
  includeFurnishing: false,
};

const locale = (isEn) => (isEn ? "en-US" : "fr-FR");

export const money = (n, isEn) => Math.round(n).toLocaleString(locale(isEn));

export const pct = (n, isEn, digits = 2) =>
  `${n.toLocaleString(locale(isEn), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}${isEn ? "%" : " %"}`;

/** Taux de rendement interne d'une suite de flux (bissection, sans dépendance). */
export function computeIrr(flows) {
  const npv = (rate) => flows.reduce((acc, flow, index) => acc + flow / Math.pow(1 + rate, index), 0);

  let low = -0.95;
  let high = 2;
  let lowValue = npv(low);
  let highValue = npv(high);
  if (lowValue * highValue > 0) return null;

  for (let i = 0; i < 200; i += 1) {
    const mid = (low + high) / 2;
    const midValue = npv(mid);
    if (lowValue * midValue <= 0) {
      high = mid;
      highValue = midValue;
    } else {
      low = mid;
      lowValue = midValue;
    }
  }

  return (low + high) / 2;
}

/** Occupation de référence du modèle : les charges y valent le montant de base. */
export const OPEX_REF_OCCUPANCY = 87;

/**
 * Charges d'exploitation pour une occupation donnée : une part fixe et une part
 * variable (ménage, linge, eau, électricité, consommables) qui suit l'occupation.
 */
export function computeOpex(inputs) {
  const variableShare = (inputs.opexVariablePct ?? 40) / 100;
  const variable = inputs.opex * variableShare * (inputs.occupancy / OPEX_REF_OCCUPANCY);
  const fixed = inputs.opex * (1 - variableShare);
  return Math.round(fixed + variable);
}

/** Modèle de performance locative à partir des hypothèses saisies. */
export function computeModel(inputs) {
  const invested = inputs.investment + (inputs.includeFurnishing ? inputs.furnishing : 0);
  const nights = Math.round((365 * inputs.occupancy) / 100);
  const gross = nights * inputs.rate;
  const ota = (gross * inputs.otaPct) / 100;
  const management = (gross * inputs.mgmtPct) / 100;
  const tax = (gross * inputs.taxPct) / 100;
  const opex = computeOpex(inputs);
  const net = gross - ota - management - tax - opex;

  const roi = invested > 0 ? (net / invested) * 100 : 0;
  const payback = net > 0 ? invested / net : null;

  const flows = [-invested];
  const series = [];
  let cumulative = 0;

  for (let year = 1; year <= inputs.years; year += 1) {
    const cash = net * Math.pow(1 + inputs.growthPct / 100, year - 1);
    flows.push(cash);
    cumulative += cash;
    series.push({ year, cumulative: Math.round(cumulative) });
  }

  return {
    invested,
    nights,
    gross,
    ota,
    management,
    tax,
    opex,
    net,
    roi,
    payback,
    irr: net > 0 ? computeIrr(flows) : null,
    cumulative,
    totalReturn: invested > 0 ? (cumulative / invested) * 100 : 0,
    series,
  };
}