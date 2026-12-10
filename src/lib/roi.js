import { BUILD_DURATION_MONTHS, PAYMENT_SCHEDULE } from "./paymentSchedule.js";
import { PHASE3_BUILD_START_MONTH } from "./villas.js";

export const LEASEHOLD_END_MONTH = "2067-08";
export const ACQUISITION_COSTS = {
  construction: 235000,
  landLease: 35000,
  architect: 7000,
  sharedFacilities: 20000,
};

export const DEFAULT_INPUTS = {
  occupancy: 80,
  rate: 300,
  opex: 14900,
  opexVariablePct: 40,
  channel: "booking",
  otaPct: 15,
  otaSharePct: 90,
  mgmtPct: 15,
  taxPct: 10,
  growthPct: 2,
  costGrowthPct: 2,
  renovationPct: 0,
  years: 38,
  investment: Object.values(ACQUISITION_COSTS).reduce((total, amount) => total + amount, 0),
  acquisitionFees: 0,
  furnishing: 20000,
  includeFurnishing: true,
};

export const OCCUPANCY_SCENARIOS = [
  { occupancy: 70, fr: "Conservateur", en: "Conservative" },
  { occupancy: 80, fr: "Référence", en: "Baseline" },
  { occupancy: 90, fr: "Optimiste", en: "Optimistic" },
];

const locale = (isEn) => (isEn ? "en-US" : "fr-FR");
const monthsInYear = 12;

export function money(n, isEn) {
  const roundedAmount = Math.round(n);
  return (roundedAmount === 0 ? 0 : roundedAmount).toLocaleString(locale(isEn));
}

export const usd = (n, isEn) => isEn
  ? `USD ${money(n, isEn)}`
  : `${money(n, isEn)} USD`;

export const pct = (n, isEn, digits = 2) =>
  `${n.toLocaleString(locale(isEn), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}${isEn ? "%" : " %"}`;

export const formatYears = (n, isEn) =>
  `${n.toLocaleString(locale(isEn), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })} ${isEn ? "yrs" : "ans"}`;

export const currentMonth = () => new Date().toISOString().slice(0, 7);

function monthIndex(value) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) return null;
  return Number(value.slice(0, 4)) * monthsInYear + Number(value.slice(5)) - 1;
}

/** Calcule un TRI annualisé pour des flux périodiques présentant un seul changement de signe. */
export function computeIrr(flows, periodsPerYear = 1) {
  let changes = 0;
  let sign = 0;
  for (const flow of flows) {
    const nextSign = Math.sign(flow);
    if (nextSign === 0) continue;
    if (sign !== 0 && nextSign !== sign) changes += 1;
    sign = nextSign;
  }
  if (changes !== 1) return null;

  const npv = (periodRate) =>
    flows.reduceRight((balance, flow) => flow + balance / (1 + periodRate), 0);

  let low = -0.9999;
  let high = 2;
  let lowValue = npv(low);
  while (Math.sign(lowValue) === Math.sign(npv(high)) && high < 1024) high *= 2;
  if (Math.sign(lowValue) === Math.sign(npv(high))) return null;

  for (let i = 0; i < 60; i += 1) {
    const mid = (low + high) / 2;
    const midValue = npv(mid);
    if (Math.abs(midValue) < 1e-7) return Math.pow(1 + mid, periodsPerYear) - 1;
    if (Math.sign(lowValue) === Math.sign(midValue)) {
      low = mid;
      lowValue = midValue;
    } else {
      high = mid;
    }
  }
  return Math.pow(1 + (low + high) / 2, periodsPerYear) - 1;
}

export const OPEX_REF_OCCUPANCY = 87;

export function computeOpex(inputs) {
  const variableShare = (inputs.opexVariablePct ?? 40) / 100;
  const variable = inputs.opex * variableShare * (inputs.occupancy / OPEX_REF_OCCUPANCY);
  const fixed = inputs.opex * (1 - variableShare);
  return Math.round(fixed + variable);
}

export function computeModel(inputs) {
  const furniture = inputs.includeFurnishing ? inputs.furnishing : 0;
  const acquisitionFees = inputs.acquisitionFees ?? 0;
  const invested = inputs.investment + furniture + acquisitionFees;
  const nights = Math.round((365 * inputs.occupancy) / 100);
  const gross = nights * inputs.rate;
  const otaSharePct = inputs.channel === "direct" ? 0 : inputs.otaSharePct ?? 100;
  const ota = gross * (otaSharePct / 100) * (inputs.otaPct / 100);
  const management = (gross * inputs.mgmtPct) / 100;
  const tax = (gross * inputs.taxPct) / 100;
  const opex = computeOpex(inputs);
  const renovation = (gross * (inputs.renovationPct ?? 0)) / 100;
  const incomeAfterRevenueBasedCosts = gross - ota - management - tax - renovation;
  const net = incomeAfterRevenueBasedCosts - opex;

  const roi = invested > 0 ? (net / invested) * 100 : 0;
  const payback = net > 0 ? invested / net : null;

  const firstPayment = monthIndex(inputs.startMonth) ?? monthIndex(currentMonth());
  const constructionStart = Math.max(firstPayment, monthIndex(PHASE3_BUILD_START_MONTH));
  const buildWait = constructionStart - firstPayment;
  const handover = buildWait + BUILD_DURATION_MONTHS;
  const leaseholdEnd = monthIndex(LEASEHOLD_END_MONTH) - firstPayment;
  const availableMonths = Math.max(0, leaseholdEnd - handover);
  const rentalMonths = Math.min(Math.max(0, Math.round(inputs.years * monthsInYear)), availableMonths);
  const lastMonth = Math.max(0, Math.min(handover + rentalMonths, leaseholdEnd));
  const flows = Array(lastMonth + 1).fill(0);

  PAYMENT_SCHEDULE.forEach(({ month, share }, index) => {
    const paymentMonth = index < 2 ? month : month + buildWait;
    if (paymentMonth <= lastMonth) flows[paymentMonth] -= inputs.investment * share;
  });
  if (lastMonth >= 1) flows[1] -= acquisitionFees;
  if (lastMonth >= handover) flows[handover] -= furniture;

  const rentGrowth = 1 + inputs.growthPct / 100;
  const costGrowth = 1 + (inputs.costGrowthPct ?? 0) / 100;
  const series = [];
  let cumulative = 0;
  let balance = 0;
  let projectPayback = null;
  for (let month = 0; month <= lastMonth; month += 1) {
    if (month > handover) {
      const rentalYearIndex = Math.floor((month - handover - 1) / monthsInYear);
      const netCash = (
        incomeAfterRevenueBasedCosts * Math.pow(rentGrowth, rentalYearIndex)
        - opex * Math.pow(costGrowth, rentalYearIndex)
      ) / monthsInYear;
      flows[month] += netCash;
      cumulative += netCash;
    }

    const previousBalance = balance;
    balance += flows[month];
    if (projectPayback === null && month > handover && previousBalance < 0 && balance >= 0) {
      projectPayback = (month - 1 + -previousBalance / flows[month]) / monthsInYear;
    }

    series.push({
      year: month / monthsInYear,
      cumulative: Math.round(cumulative),
      balance: Math.round(balance),
    });
  }

  return {
    invested,
    nights,
    gross,
    ota,
    otaSharePct,
    management,
    tax,
    opex,
    renovation,
    net,
    roi,
    payback,
    projectPayback,
    irr: rentalMonths > 0 ? computeIrr(flows, monthsInYear) : null,
    cumulative,
    totalReturn: invested > 0 && rentalMonths > 0 ? (balance / invested) * 100 : null,
    availableMonths,
    rentalMonths,
    series,
  };
}
