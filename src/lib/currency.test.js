import assert from "node:assert/strict";
import test from "node:test";
import { createCurrencyView, normalizeMarket, preferredCurrency } from "./currency.js";
import { parseEuroReferenceRates } from "./exchange-rates.server.js";
import { computeModel, DEFAULT_INPUTS } from "./roi.js";

const referenceXml = `
<Cube time='2026-12-09'>
  <Cube currency='USD' rate='1.0880'/>
  <Cube currency='AUD' rate='1.6507'/>
  <Cube currency='GBP' rate='0.83390'/>
  <Cube currency='SGD' rate='1.4064'/>
</Cube>`;
const rates = parseEuroReferenceRates(referenceXml, Date.parse("2026-12-10T00:00:00Z"));

test("an explicit quote takes priority over the campaign market and browser region", () => {
  assert.equal(normalizeMarket("AU"), "au");
  assert.equal(normalizeMarket("other"), undefined);
  assert.equal(preferredCurrency("gbp", "au", ["fr-FR"], false), "GBP");
  assert.equal(preferredCurrency(undefined, "au", ["fr-FR"], false), "AUD");
  assert.equal(preferredCurrency(undefined, undefined, ["en-SG"], true), "SGD");
  assert.equal(preferredCurrency(undefined, undefined, ["en-GB"], true), "GBP");
  assert.equal(preferredCurrency(undefined, undefined, [], false), "EUR");
  assert.equal(preferredCurrency(undefined, undefined, ["en"], true), "USD");
});

test("market displays round-trip through the USD-based simulation", () => {
  const { net, invested, roi } = computeModel(DEFAULT_INPUTS);
  for (const currency of ["AUD", "EUR", "GBP", "SGD", "USD"]) {
    const view = createCurrencyView(currency, rates, true);
    assert.equal(view.currency, currency);
    const localNet = view.toDisplay(net);
    const localInvestment = view.toDisplay(invested);
    assert.ok(Math.abs(localNet / localInvestment * 100 - roi) < 1e-10);
    assert.ok(Math.abs(view.toUsd(localNet) - net) < 1e-10);
    assert.match(view.format(net), new RegExp(currency));
    assert.equal(view.format(-0), view.format(0));
  }
});

test("expired or incomplete market rates fall back to USD", () => {
  assert.equal(parseEuroReferenceRates(referenceXml, Date.parse("2026-12-17T00:00:00Z")), null);
  assert.equal(parseEuroReferenceRates(referenceXml.replace("SGD", "CAD"), Date.parse("2026-12-10T00:00:00Z")), null);
  const view = createCurrencyView("GBP", null, false);
  assert.equal(view.currency, "USD");
  assert.equal(view.toDisplay(397000), 397000);
});
