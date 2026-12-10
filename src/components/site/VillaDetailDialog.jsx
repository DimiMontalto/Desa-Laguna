import { Link } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";
import { villaName } from "@/lib/villas";

export const VILLA_STATUS = {
  available: {
    fr: "Disponible",
    en: "Available",
    dot: "bg-bay-lagoon",
    tone: "border-bay-lagoon/40 text-bay-lagoon",
  },
  option: {
    fr: "Sous option",
    en: "Under option",
    dot: "bg-bay-coral",
    tone: "border-bay-coral/50 text-bay-coral",
  },
  sold: {
    fr: "Vendue",
    en: "Sold",
    dot: "bg-muted-foreground",
    tone: "border-border text-muted-foreground",
  },
};

export default function VillaDetailDialog({ villa, positionLabel, open, onOpenChange }) {
  const { t, isEn } = useLang();
  if (!villa) return null;

  const status = VILLA_STATUS[villa.status] || VILLA_STATUS.available;
  const isSold = villa.status === "sold";

  const specs = [
    { label: t("Surface habitable", "Living area"), value: "150–200 m²" },
    { label: t("Terrain", "Land"), value: t("1,5–2 ares", "1.5–2 ares") },
    { label: t("Chambres", "Bedrooms"), value: t("2 en suite", "2 en-suite") },
    { label: t("Emplacement", "Position"), value: positionLabel },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-24px)] max-w-[920px] gap-0 overflow-hidden border-border bg-background p-0">
        <div className="grid md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="relative hidden md:block">
            <Image
              src={IMG.exterior}
              fittingType="fill"
              alt={t("Villa de la phase 3 et sa piscine privée", "Phase 3 villa and its private pool")}
              className="h-full min-h-[440px] w-full object-cover"
            />
          </div>

          <div className="min-w-0 max-h-[85dvh] overflow-y-auto p-5 pt-12 sm:p-9">
            <p className="eyebrow">
              {t("Villa", "Villa")} {villa.n} · Phase 3
            </p>

            <DialogTitle className="mt-3 flex items-baseline gap-3 font-heading text-[clamp(2rem,3.2vw,2.9rem)] font-normal leading-none tracking-[-0.02em]">
              <span className="text-[0.68em] font-extralight italic tracking-[-0.04em] text-secondary">
                {villa.n}
              </span>
              <span>{villaName(villa.n)}</span>
            </DialogTitle>

            <span
              className={`mt-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[9.5px] uppercase tracking-[0.18em] ${status.tone}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
              {isEn ? status.en : status.fr}
            </span>

            <DialogDescription className="mt-5 text-[14.5px] leading-[1.75] text-muted-foreground">
              {t(
                "Deux chambres en suite, piscine privée, jardin clos et accès aux espaces partagés du domaine. Une villa livrée en phase 1 peut être visitée sur rendez-vous.",
                "Two en-suite bedrooms, a private pool, an enclosed garden and access to the estate’s shared spaces. A completed Phase 1 villa can be viewed by appointment."
              )}
            </DialogDescription>

            <dl className="mt-6 grid grid-cols-2 gap-x-6">
              {specs.map((spec) => (
                <div key={spec.label} className="border-t border-border py-3">
                  <dt className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">{spec.label}</dt>
                  <dd className="mt-1.5 text-[13.5px]">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 flex flex-wrap items-end justify-between gap-2 border-t border-border pt-5">
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t("Prix fixe", "Fixed price")}
                </p>
                <p className="num mt-1 text-[26px] leading-none">
                  {isEn ? "USD 297,000" : "USD 297 000"}
                </p>
              </div>
              <p className="text-[11px] sm:text-right leading-[1.5] text-muted-foreground">
                {t("Hors mobilier et frais d’acquisition", "Excludes furnishing and acquisition costs")}
              </p>
            </div>

            <p className="mt-4 text-[11px] leading-[1.6] text-muted-foreground">
              {t(
                "Disponible : libre à la réservation · Sous option : réservée sous option · Vendue : attribuée.",
                "Available: open for reservation · Under option: held under option · Sold: allocated."
              )}
            </p>

            <Link
              to={isSold ? "/villas" : "/reserver"}
              hash={isSold ? "parcelles" : undefined}
              search={isSold ? undefined : { type: "visite", plot: villa.n }}
              className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-[3px] bg-primary px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-foreground"
            >
              {isSold
                ? t("Voir les villas disponibles", "See available villas")
                : t("Réserver une visite", "Book a Visit")}
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}