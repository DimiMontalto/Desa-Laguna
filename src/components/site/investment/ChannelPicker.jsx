export const CHANNELS = [
  { id: "booking", name: "Booking.com", pct: 15 },
  { id: "airbnb", name: "Airbnb", pct: 3 },
  { id: "expedia", name: "Expedia", pct: 15 },
  { id: "other", fr: "Autres OTA", en: "Other OTAs", pct: 18 },
  { id: "direct", fr: "Réservation directe", en: "Direct booking", pct: 0 },
];

export default function ChannelPicker({ label, hint, value, onChange, isEn }) {
  return (
    <div>
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
        <span className="num text-[14px] whitespace-nowrap">{value.pct} %</span>
      </span>

      <div className="mt-3 flex flex-wrap gap-2">
        {CHANNELS.map((channel) => {
          const active = channel.id === value.id;
          const name = isEn && channel.en ? channel.en : channel.fr || channel.name;
          return (
            <button
              key={channel.id}
              type="button"
              onClick={() => onChange(channel)}
              aria-pressed={active}
              className={`inline-flex items-center gap-2 rounded-[3px] border px-3 py-2 text-[10.5px] tracking-[0.04em] transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-foreground hover:border-foreground"
              }`}
            >
              {name}
              <span className={active ? "opacity-70" : "text-muted-foreground"}>{channel.pct} %</span>
            </button>
          );
        })}
      </div>

      {hint && <p className="mt-2.5 text-[11px] leading-[1.55] text-muted-foreground">{hint}</p>}
    </div>
  );
}