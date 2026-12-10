import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/images";
import { PHASE3_VILLAS, villaName } from "@/lib/villas";
import { VILLA_STATUS } from "@/components/site/VillaDetailDialog";

const PINS = [
  { n: "11", x: 34.9, y: 33.5 },
  { n: "12", x: 47.1, y: 41.7 },
  { n: "13", x: 60, y: 49.2 },
  { n: "14", x: 72.8, y: 56.5 },
  { n: "15", x: 86.1, y: 65 },
];

const PIN_TONE = {
  available: "bg-bay-lagoon border-background",
  option: "bg-bay-coral border-background",
  sold: "bg-muted-foreground border-background/70",
};

const statusOf = (n) => PHASE3_VILLAS.find((villa) => villa.n === n)?.status || "available";

export default function Phase3Plan({ t, selected, onSelect }) {
  return (
    <div>
      <div className="relative overflow-hidden rounded-[10px] bg-muted">
        <div className="relative origin-[78%_53.5%] scale-[1.6]">
          <Image
            src={IMG.phase3Plan}
            fittingType="fill"
            alt={t(
              "Plan de la phase 3 : cinq villas numérotées de 11 à 15, piscines privées et accès plage",
              "Phase 3 plan: five villas numbered 11 to 15, private pools and beach access"
            )}
            className="block h-auto w-full"
          />

          {PINS.map((pin) => {
            const isActive = selected === pin.n;
            const status = statusOf(pin.n);
            const meta = VILLA_STATUS[status] || VILLA_STATUS.available;

            return (
              <button
                key={pin.n}
                type="button"
                onClick={() => onSelect(isActive ? null : pin.n)}
                aria-pressed={isActive}
                aria-label={t(
                  `Villa ${pin.n} — ${villaName(pin.n)} — ${meta.fr}`,
                  `Villa ${pin.n} — ${villaName(pin.n)} — ${meta.en}`
                )}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                className="group absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <span
                  className={`block rounded-full border-2 shadow-[0_1px_8px_rgba(16,31,51,0.5)] transition-all duration-200 ${
                    PIN_TONE[status] || PIN_TONE.available
                  } ${isActive ? "h-6 w-6 ring-4 ring-background/70" : "h-5 w-5 group-hover:h-6 group-hover:w-6"}`}
                />
                <span
                  className={`pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-[4px] bg-foreground px-3.5 py-1.5 text-[11.5px] uppercase tracking-[0.14em] text-background shadow-[0_2px_12px_rgba(16,31,51,0.35)] transition-opacity duration-150 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  }`}
                >
                  {pin.n} · {villaName(pin.n)} · {t(meta.fr, meta.en)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        {Object.entries(VILLA_STATUS).map(([key, meta]) => {
          const count = PHASE3_VILLAS.filter((villa) => villa.status === key).length;
          return (
            <span
              key={key}
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
            >
              <span className={`h-2.5 w-2.5 rounded-full ${meta.dot}`} />
              {t(meta.fr, meta.en)}
              <span className="text-foreground">({count})</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}