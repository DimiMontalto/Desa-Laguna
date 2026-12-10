import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";
import { COMPLIMENTARY_STAY } from "@/lib/villas";

export default function ComplimentaryNights() {
  const { t } = useLang();

  return (
    <section className="pb-16 sm:pb-20">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-[14px] border border-border bg-card lg:grid-cols-2">
          <div className="bg-primary p-8 text-primary-foreground sm:p-10">
            <h2 className="h3 text-[clamp(1.8rem,2.5vw,2.5rem)] text-primary-foreground">
              {t(`${COMPLIMENTARY_STAY.nights} nuits offertes`, `${COMPLIMENTARY_STAY.nights} complimentary nights`)}
            </h2>
            <p className="mt-4 max-w-[36ch] text-[14.5px] leading-[1.7] text-primary-foreground/80">
              {t(COMPLIMENTARY_STAY.fr, COMPLIMENTARY_STAY.en)}
            </p>
          </div>

          <div className="relative min-h-[260px] lg:min-h-0">
            <Image
              src={IMG.pool}
              alt={t("Terrasse et piscine du domaine", "Estate terrace and pool")}
              loading="lazy"
              className="absolute inset-0 h-full w-full"
            />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-primary to-transparent lg:w-28" />
          </div>

        </div>
      </div>
    </section>
  );
}
