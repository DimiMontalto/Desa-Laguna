import { Link } from "@tanstack/react-router";
import { VILLA_STATUS } from "@/components/site/VillaDetailDialog";
import { villaName } from "@/lib/villas";
import { useLang } from "@/lib/i18n";

export default function VillaCollectionRow({
  villa,
  blurb,
  positionLabel,
  index,
  featured,
  onSelect,
}) {
  const { t, isEn } = useLang();
  const status = VILLA_STATUS[villa.status] || VILLA_STATUS.available;
  const isAvailable = villa.status === "available";

  const facts = [
    { label: t("Emplacement", "Position"), value: positionLabel },
    { label: t("Habitable", "Living area"), value: "150–200 m²" },
    { label: t("Terrain", "Land"), value: t("1,5–2 ares", "1.5–2 ares") },
  ];

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      style={{ animationDelay: `${index * 0.08}s` }}
      className="rise group cursor-pointer py-8 transition-colors duration-300 hover:bg-foreground/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:py-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-6 lg:px-4"
    >
      <div className="flex items-end justify-between gap-4 lg:col-span-2 lg:block">
        <p className="font-heading text-[clamp(3.5rem,5.5vw,5.5rem)] font-extralight italic leading-[0.8] tracking-[-0.04em] text-secondary">
          {villa.n}
        </p>
        <p className="pb-1 text-[10px] uppercase tracking-[0.18em] text-foreground/45 lg:mt-3 lg:pb-0">
          {t("Parcelle", "Plot")} {villa.n}
        </p>
      </div>

      <div className="mt-5 lg:col-span-4 lg:mt-0">
        <div className="flex items-baseline gap-3">
          <h3 className="font-heading text-[clamp(1.75rem,2.3vw,2.35rem)] font-normal leading-none tracking-[-0.02em]">
            {villaName(villa.n)}
          </h3>
          <span
            aria-hidden="true"
            className="text-[15px] text-foreground/35 transition-colors duration-300 group-hover:text-secondary"
          >
            →
          </span>
        </div>
        <p className="mt-3 max-w-[36ch] text-[15.5px] leading-[1.6] text-foreground/70">{blurb}</p>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-2 lg:mt-0 lg:block lg:space-y-3">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-[9.5px] uppercase tracking-[0.18em] text-foreground/45">
              {fact.label}
            </dt>
            <dd className="mt-1 text-[13.5px] leading-[1.4]">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 lg:col-span-2 lg:mt-0 lg:block">
        <p className="num text-[clamp(1.25rem,1.7vw,1.6rem)] leading-none">
          {isEn ? "USD 297,000" : "USD 297 000"}
        </p>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[9px] uppercase tracking-[0.16em] lg:mt-3 ${
            isAvailable ? "border-secondary text-foreground/70" : "border-border text-foreground/45"
          }`}
        >
          {isAvailable && <span className="h-1.5 w-1.5 rounded-full bg-secondary" />}
          {isEn ? status.en : status.fr}
        </span>
      </div>

      <div className="mt-5 lg:col-span-2 lg:mt-0 lg:flex lg:justify-end">
        {isAvailable ? (
          <Link
            to="/reserver"
            search={{ type: "visite", plot: villa.n }}
            onClick={(event) => event.stopPropagation()}
            className={`inline-flex h-[52px] w-full items-center justify-center rounded-[3px] px-3 text-center text-[10px] font-medium uppercase tracking-[0.12em] transition-colors lg:min-h-11 lg:w-full ${
              featured
                ? "bg-primary text-primary-foreground hover:bg-foreground"
                : "border border-foreground/30 text-foreground hover:border-foreground hover:bg-foreground hover:text-background"
            }`}
          >
            {t("Réserver une visite", "Book a Visit")}
          </Link>
        ) : (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onSelect();
            }}
            className="inline-flex h-[52px] w-full items-center justify-center rounded-[3px] border border-border px-4 text-[10px] font-medium uppercase tracking-[0.12em] text-foreground/60 transition-colors hover:border-foreground hover:text-foreground lg:h-11 lg:w-auto"
          >
            {t("Voir la villa", "View the villa")}
          </button>
        )}
      </div>
    </div>
  );
}