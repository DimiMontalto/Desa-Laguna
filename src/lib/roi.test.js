import assert from "node:assert/strict";
import { test } from "node:test";
import { computeModel, DEFAULT_INPUTS } from "./roi.js";

const reference = { ...DEFAULT_INPUTS, startMonth: "2026-12" };

test("matches the audited rental reference at 80% occupancy", () => {
  const model = computeModel(reference);
  assert.equal(model.invested, 317000);
  assert.equal(model.nights, 292);
  assert.equal(model.gross, 87600);
  assert.equal(model.ota, 11826);
  assert.equal(model.opex, 14420);
  assert.equal(model.net, 39454);
  assert.equal(model.roi.toFixed(2), "12.45");
  assert.equal(model.payback.toFixed(2), "8.03");

  assert.equal(computeModel({ ...reference, includeFurnishing: false }).invested, 297000);
  const withFeesAndReserve = computeModel({ ...reference, acquisitionFees: 5000, renovationPct: 2 });
  assert.equal(withFeesAndReserve.invested, 322000);
  assert.equal(withFeesAndReserve.renovation, 1752);
  assert.equal(withFeesAndReserve.net, 37702);
  assert.equal(withFeesAndReserve.roi.toFixed(2), "11.71");
});

test("counts the pre-construction wait and milestone payments from the first payment", () => {
  const model = computeModel({ ...reference, growthPct: 0, costGrowthPct: 0 });
  assert.equal(model.series[0].balance, -29700);
  assert.equal(model.series[5].balance, -74250);
  assert.equal(model.series[6].balance, -133650);
  assert.equal(model.series[21].balance, -317000);
  assert.equal(model.series[21].cumulative, 0);
  assert.equal(model.series[22].cumulative, 3288);
  assert.ok(Math.abs(model.projectPayback - model.payback - 21 / 12) < 1e-10);
  assert.equal(model.irr.toFixed(4), "0.1159");
});

test("caps the forecast at the lease expiry even with a longer requested horizon", () => {
  const model = computeModel({ ...reference, startMonth: "2065-12" });
  assert.equal(model.rentalMonths, 2);
  assert.equal(model.series.length, 21);
  assert.equal(model.series.at(-1).cumulative, 6576);
  assert.equal(model.projectPayback, null);
});

test("applies operating cost inflation separately from nightly rate growth", () => {
  const flat = computeModel({ ...reference, years: 2, growthPct: 0, costGrowthPct: 0 });
  const withCostGrowth = computeModel({ ...reference, years: 2, growthPct: 0, costGrowthPct: 5 });
  assert.equal(flat.net, withCostGrowth.net);
  assert.equal(flat.series.at(-1).balance - withCostGrowth.series.at(-1).balance, 721);
  assert.ok(withCostGrowth.irr < flat.irr);
});

test("operating costs rise gradually with occupancy and match the 87% baseline", () => {
  const cases = [[30,10995],[70,13735],[80,14420],[87,14900],[90,15106],[100,15791]];
  for (const [occupancy, expected] of cases) {
    const model = computeModel({ ...reference, occupancy });
    assert.equal(model.opex, expected);
    assert.equal(model.net, model.gross - model.ota - model.management - model.tax - model.opex - model.renovation);
  }
});
