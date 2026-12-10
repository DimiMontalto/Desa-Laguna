import { Link } from "@tanstack/react-router";
import SectionHead from "@/components/site/SectionHead";
import { Image } from "@/components/ui/image";
import { useLang } from "@/lib/i18n";
import {
  PHASE1_COUNT,
  PHASE1_INITIAL_OCCUPANCY,
  PHASE1_RENTAL_START,
  PHASE1_RENTAL_VILLA_COUNT,
} from "@/lib/villas";

export default function Phase1Performance() {
  const { t } = useLang();

  const stats = [
    {
      value: t(`${PHASE1_INITIAL_OCCUPANCY} %`, `${PHASE1_INITIAL_OCCUPANCY}%`),
      label: t(
        `Occupation au démarrage · ${PHASE1_RENTAL_VILLA_COUNT} villas en location`,
        `Initial occupancy · ${PHASE1_RENTAL_VILLA_COUNT} rental villas`
      ),
    },
    { value: PHASE1_COUNT, label: t("Villas livrées et vendues", "Villas completed and sold") },
    { value: t(PHASE1_RENTAL_START.fr, PHASE1_RENTAL_START.en), label: t("Début des locations", "Rental operations launched") },
  ];

  return (
    <section id="phase-1" className="scroll-mt-24 border-y border-border bg-card py-16 sm:py-24">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHead
            eyebrow={t("Desa Laguna · Phase 1", "Desa Laguna · Phase 1")}
            title={t("Les premiers résultats locatifs", "Early rental results")}
            intro={t(
              "Les six premières villas du domaine ont été livrées et vendues. Quatre accueillent les premiers voyageurs.",
              "The estate’s first six villas have been completed and sold. Four have started welcoming guests."
            )}
          />
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-5 sm:grid-cols-3">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <dt className="text-[12px] leading-snug text-muted-foreground">{label}</dt>
                <dd className="num mt-2 text-xl text-primary sm:text-2xl">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[12px] leading-relaxed text-muted-foreground">
            {t(
              "Données de démarrage communiquées en décembre 2026. L’occupation et les revenus futurs peuvent varier selon la saison et les conditions d’exploitation.",
              "Early operating figures as reported in December 2026. Future occupancy and income may vary with seasonality and operating conditions."
            )}
          </p>
          <Link
            to="/reserver"
            search={{ type: "visite" }}
            className="mt-6 inline-flex border-b border-primary/45 pb-1 text-sm font-medium text-primary hover:border-primary"
          >
            {t("Visiter une villa livrée", "View a completed villa")}
          </Link>
        </div>
        <figure>
          <Image
            src="/images/villa-a.jpg"
            loading="lazy"
            alt={t("Cuisine de la Villa Dune, livrée en phase 1", "Kitchen at Villa Dune, completed in Phase 1")}
            className="aspect-[4/3] w-full rounded-[14px] object-cover"
          />
          <figcaption className="mt-2 text-[11px] text-muted-foreground">
            {t("Villa Dune · Phase 1", "Villa Dune · Phase 1")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
