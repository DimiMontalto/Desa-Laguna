import { useLang } from "@/lib/i18n";

export default function CalcSlider({ label, value, min, max, step = 1, suffix = "", disabled, onChange }) {
  const { isEn } = useLang();
  const formattedValue = `${value.toLocaleString(isEn ? "en-US" : "fr-FR")}${suffix}`;

  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
        <span className="num text-[14px] whitespace-nowrap" aria-hidden="true">
          {formattedValue}
        </span>
      </span>
      <input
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
    </label>
  );
}
