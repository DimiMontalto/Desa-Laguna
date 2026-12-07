import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export default function ComplimentaryNights() {
  const { t } = useLang();

  const conditions = [
    t("Sujet à disponibilité", "Subject to availability"),
    t("À prendre en une ou deux fois", "Taken in one or two stays"),
    t("Dès que le premier versement est réglé", "Once the first payment is settled"),
  ];

  return (
    <section className="pb-16 sm:pb-20">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-[14px] border border-border bg-card lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,0.6fr)]">
          <div className="bg-primary p-8 text-primary-foreground sm:p-10">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-primary-foreground/40 text-[8.5px] uppercase tracking-[0.18em] text-primary-foreground/85">
              {t("Cadeau", "Gift")}
            </span>
            <p className="mt-7 text-[10px] uppercase tracking-[0.24em] text-secondary">
              {t("Un avantage exclusif", "A special benefit")}
            </p>
            <h2 className="h3 mt-3 text-[clamp(1.8rem,2.5vw,2.5rem)] text-primary-foreground">
              {t("8 nuits offertes", "8 complimentary nights")}
            </h2>
            <p className="mt-4 max-w-[36ch] text-[14.5px] leading-[1.7] text-primary-foreground/80">
              {t(
                "Huit nuits dans l'une des villas du domaine, pendant la construction : de quoi vivre le lieu avant de vous y installer.",
                "Eight nights in one of the estate villas during construction: a chance to live the place before you move in."
              )}
            </p>
            <ul className="mt-6 space-y-2.5 border-t border-primary-foreground/15 pt-5">
              {conditions.map((condition) => (
                <li
                  key={condition}
                  className="flex gap-2.5 text-[12.5px] leading-[1.6] text-primary-foreground/75"
                >
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-secondary" />
                  {condition}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-h-[260px] lg:min-h-0">
            <Image
              src={IMG.pool}
              alt={t("Terrasse et piscine du domaine", "Estate terrace and pool")}
              className="absolute inset-0 h-full w-full"
            />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-primary to-transparent lg:w-28" />
          </div>

          <div className="flex flex-col justify-center bg-muted p-8 sm:p-10">
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              {t("Plus qu'un investissement.", "More than an investment.")}
            </p>
            <p className="h3 mt-3">{t("Un endroit où appartenir.", "A place to belong.")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}