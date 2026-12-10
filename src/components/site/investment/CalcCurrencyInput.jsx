import { useState } from "react";

export default function CalcCurrencyInput({
  currencyView, label, value, onChange, min = 0, max = Infinity, className = "",
}) {
  const [draft, setDraft] = useState(null);
  const displayedValue = currencyView.toDisplay(value).toLocaleString(currencyView.locale, {
    useGrouping: false,
    maximumFractionDigits: 2,
  });

  function changeAmount(event) {
    const text = event.target.value;
    setDraft(text);

    const normalized = text.replace(/\s/g, "").replace(",", ".");
    if (normalized === "" && min === 0) {
      onChange(0);
      return;
    }
    if (!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(normalized)) return;

    const amount = Number(normalized);
    const displayMin = Number(currencyView.toDisplay(min).toFixed(2));
    const displayMax = Number(currencyView.toDisplay(max).toFixed(2));
    if (Number.isFinite(amount) && amount >= displayMin && amount <= displayMax) {
      onChange(Math.min(max, Math.max(min, currencyView.toUsd(amount))));
    }
  }

  return (
    <span className={`relative block ${className}`}>
      <input
        type="text"
        inputMode="decimal"
        aria-label={`${label} (${currencyView.currency})`}
        value={draft ?? displayedValue}
        onChange={changeAmount}
        onBlur={() => setDraft(null)}
        className="w-full rounded-[3px] border border-border bg-background px-3 py-2 pr-12 text-sm tabular-nums"
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
        {currencyView.currency}
      </span>
    </span>
  );
}
