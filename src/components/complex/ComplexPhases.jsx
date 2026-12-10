import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/site/SectionHead";
import { useLang } from "@/lib/i18n";
import {
  ESTATE_VILLA_COUNT,
  PHASE1_COUNT,
  PHASE2_COUNT,
  PHASE3_AVAILABLE_COUNT,
  PHASE3_COUNT,
  PHASE3_OPTION_COUNT,
} from "@/lib/villas";

export default function ComplexPhases() {
  const { t } = useLang();

  const phases = [
    {
      num: PHASE1_COUNT,
      phase: t("Phase 1", "Phase 1"),
      status: t("Construites et vendues", "Completed and sold"),
      text: t(
        "Les premières villas du domaine. Les locations ont démarré à la mi-octobre 2026.",
        "The estate’s first villas. Rental operations launched in mid-October 2026."
      ),
    },
    {
      num: PHASE2_COUNT,
      phase: t("Phase 2", "Phase 2"),
      status: t("Projet investisseurs", "Private investor project"),
      text: t(
        "Cette phase concerne un groupe d’investisseurs privés.",
        "This phase is for a group of private investors."
      ),
    },
    {
      num: PHASE3_COUNT,
      phase: t("Phase 3", "Phase 3"),
      status: t("Commercialisation en cours", "Now selling"),
      text: t(
        `${PHASE3_AVAILABLE_COUNT} villas disponibles et ${PHASE3_OPTION_COUNT} sous option.`,
        `${PHASE3_AVAILABLE_COUNT} villas available and ${PHASE3_OPTION_COUNT} under option.`
      ),
      featured: true,
    },
  ];

  return (
    <section className="border-t border-border py-16 sm:py-20">
      <div className="container-x">
        <SectionHead
          eyebrow={t("La composition du domaine", "How the estate is made")}
          title={t(`${ESTATE_VILLA_COUNT} villas en trois phases`, `${ESTATE_VILLA_COUNT} villas across three phases`)}
        />

        <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-3">
          {phases.map((item) => (
            <div
              key={item.phase}
              className={
                item.featured
                  ? "rounded-[12px] bg-primary p-6 text-primary-foreground shadow-[0_18px_40px_-28px_hsl(var(--primary))] sm:-mt-3"
                  : "border-t border-border pt-5"
              }
            >
              <p
                className={`num text-[46px] leading-none ${
                  item.featured ? "text-secondary" : ""
                }`}
              >
                {item.num}
              </p>
              <p className="mt-4 text-[14.5px] font-medium">{item.phase}</p>
              <p
                className={`mt-1.5 text-[10px] uppercase tracking-[0.18em] ${
                  item.featured ? "text-secondary" : "text-muted-foreground"
                }`}
              >
                {item.status}
              </p>
              <p
                className={`mt-3 text-[13px] leading-[1.65] ${
                  item.featured ? "text-primary-foreground/75" : "text-muted-foreground"
                }`}
              >
                {item.text}
              </p>
              {item.featured && (
                <Link
                  to="/villas"
                  hash="parcelles"
                  className="mt-5 inline-flex items-center gap-2 border-b border-secondary/50 pb-1 text-[10.5px] uppercase tracking-[0.18em] text-secondary transition-colors hover:border-primary-foreground hover:text-primary-foreground"
                >
                  {t("Voir les disponibilités", "See availability")}
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-baseline justify-between border-y border-border py-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {t("Total du domaine", "Estate total")}
          </p>
          <p className="num text-[16px]">{ESTATE_VILLA_COUNT} villas</p>
        </div>

        <Link
          to="/"
          hash="phase-1"
          className="mt-6 inline-flex items-center gap-2 border-b border-primary/45 pb-1 text-sm font-medium text-primary hover:border-primary"
        >
          {t("Voir les premiers résultats locatifs", "See early rental results")}
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  );
}
