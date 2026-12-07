import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/site/SectionHead";
import { useLang } from "@/lib/i18n";

export default function ComplexPhases() {
  const { t } = useLang();

  const phases = [
    {
      num: "06",
      phase: t("Phase 1", "Phase 1"),
      status: t("Livrée", "Delivered"),
      text: t(
        "Six villas, les premières du domaine, aujourd'hui en location.",
        "Six villas, the estate's first, now rented out."
      ),
    },
    {
      num: "04",
      phase: t("Phase 2", "Phase 2"),
      status: t("Livrée · vendue", "Delivered · sold"),
      text: t(
        "Quatre villas vendues à un groupe d'investisseurs privés.",
        "Four villas sold to a group of private investors."
      ),
    },
    {
      num: "05",
      phase: t("Phase 3", "Phase 3"),
      status: t("Nouvelles · disponibles", "New · available"),
      text: t(
        "Cinq villas neuves, ajoutées face à une demande qui dépasse nos prévisions.",
        "Five new villas, added in the face of demand that exceeded our forecasts."
      ),
      featured: true,
    },
  ];

  const stats = [
    {
      value: "87 %",
      label: t("de remplissage sur les premières locations", "occupancy on the first rentals"),
    },
    {
      value: t("Mi-oct. 2026", "Mid-Oct 2026"),
      label: t("mise en location des villas livrées", "rentals opened on the delivered villas"),
    },
    {
      value: "15",
      label: t("villas au total sur le domaine", "villas in total on the estate"),
    },
  ];

  return (
    <section className="border-t border-border py-16 sm:py-20">
      <div className="container-x">
        <SectionHead
          eyebrow={t("La composition du domaine", "How the estate is made")}
          title={t("Quinze villas, trois phases.", "Fifteen villas, three phases.")}
          intro={t(
            "Desa Laguna s'est construit en trois temps : six villas en phase 1, quatre en phase 2, puis cinq villas neuves en phase 3. La demande locative a dépassé nos prévisions et nous a poussés à agrandir le domaine.",
            "Desa Laguna was built in three stages: six villas in phase 1, four in phase 2, then five new villas in phase 3. Rental demand outran our forecasts and pushed us to enlarge the estate."
          )}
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
                  {t("Voir les 5 villas", "See the 5 villas")}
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
          <p className="num text-[16px]">{t("15 villas", "15 villas")}</p>
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="num text-[30px] leading-none">{stat.value}</p>
              <p className="mt-3 max-w-[220px] text-[11.5px] leading-[1.6] text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-3xl text-[13.5px] leading-[1.75] text-muted-foreground">
          {t(
            "Les villas livrées sont en location depuis la mi-octobre 2026 et affichent 87 % de remplissage dès les premières semaines : les perspectives de rendement sont fortes. Et quelle que soit la phase de votre villa, tous les équipements communautaires — padel, pétanque, jardin, lounge, barbecue — sont proposés dans le complexe.",
            "The delivered villas have been rented out since mid-October 2026 and are already 87% booked within the first weeks: the return prospects are strong. And whatever the phase of your villa, all the community facilities — padel, pétanque, garden, lounge, barbecue — are offered within the complex."
          )}
        </p>
      </div>
    </section>
  );
}