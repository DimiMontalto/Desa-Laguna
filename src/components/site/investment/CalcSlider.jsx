import { useId } from "react";
import { useLang } from "@/lib/i18n";

export default function CalcSlider({
  label, value, min, max, step = 1, suffix = "", valueText, valueControl, disabled, onChange,
}) {
  const id = useId();
  const { isEn } = useLang();
  const formattedValue = valueText ?? `${value.toLocaleString(isEn ? "en-US" : "fr-FR")}${suffix}`;

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{label}</label>
        {valueControl ?? (
          <span className="num text-[14px] whitespace-nowrap" aria-hidden="true">{formattedValue}</span>
        )}
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-valuetext={formattedValue}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 w-full cursor-pointer accent-primary"
      />
    </div>
  );
}
