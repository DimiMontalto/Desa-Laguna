import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export default function VillaShowcase() {
  const { t } = useLang();

  const specs = [
    { label: t("Chambres", "Bedrooms"), value: t("2 en suite", "2 en suite") },
    { label: t("Niveaux", "Levels"), value: "2" },
    { label: t("Piscine", "Pool"), value: t("Privée", "Private") },
    { label: t("Surface", "Built area"), value: "150–200 m²" },
    { label: t("Terrain", "Land"), value: t("1,5–2 ares", "1.5–2 ares") },
    { label: t("Capacité", "Capacity"), value: t("Jusqu'à 10 hôtes", "Up to 10 guests") },
    { label: t("Formule", "Format"), value: "Base-build / turnkey" },
    { label: t("Livraison", "Delivery"), value: t("18 mois", "18 months") },
  ];

  const highlights = [
    t(
      "Séjour généreux et cuisine ouverte au rez-de-chaussée, prolongés par la terrasse et le bassin.",
      "A generous living room and open kitchen on the ground floor, extended by the terrace and the pool."
    ),
    t(
      "Deux chambres à l'étage, chacune avec sa salle d'eau privative.",
      "Two bedrooms upstairs, each with its own private bathroom."
    ),
    t(
      "Baies toute hauteur ouvertes sur le deck et le jardin tropical.",
      "Full-height windows opening onto the deck and the tropical garden."
    ),
    t(
      "Portes communicantes optionnelles entre villas voisines pour les familles et les groupes.",
      "Optional connecting doors between neighbouring villas for families and groups."
    ),
  ];

  return (
    <section id="villa" className="scroll-mt-24 py-20 sm:py-28">
      <div id="phase-3" className="container-x scroll-mt-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-secondary">
              <Image
                src={IMG.exterior}
                alt={t(
                  "Villa phase 3 de Desa Laguna, bassin privé et façade en teck",
                  "Phase 3 villa at Desa Laguna, private pool and teak façade"
                )}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-secondary">
                <Image
                  src={IMG.living}
                  alt={t(
                    "Séjour et cuisine ouverte d'une villa phase 3",
                    "Living room and open kitchen of a phase 3 villa"
                  )}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-secondary">
                <Image
                  src={IMG.bedroom}
                  alt={t(
                    "Chambre en suite d'une villa phase 3",
                    "En-suite bedroom of a phase 3 villa"
                  )}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow">{t("La villa · Phase 3", "The villa · Phase 3")}</p>
            <h2 className="h2 mt-4">
              {t(
                "Deux chambres. Un bassin privé. L'île devant soi.",
                "Two bedrooms. A private pool. The island in front of you."
              )}
            </h2>
            <p className="mt-6 text-[15.5px] leading-[1.75] text-muted-foreground">
              {t(
                "Un plan compact et lumineux, pensé pour la vie insulaire comme pour la location : matériaux naturels, entretien facile, rendement immédiat. Disponible en base-build ou entièrement équipée.",
                "A compact, light-filled plan designed for island living as much as for renting: natural materials, easy upkeep, immediate yield. Available base-build or fully equipped."
              )}
            </p>

            <p className="mt-5 flex items-start gap-2.5 text-[14px] leading-[1.65] text-foreground">
              <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              {t(
                "Les villas de la phase 1 sont livrées et visitables : venez découvrir, grandeur nature, à quoi ressemblera votre havre de paix tropical.",
                "Phase 1 villas are delivered and open to visit: come and see, life-size, what your tropical haven of peace will look like."
              )}
            </p>

            <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-4 border-y border-border py-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  {t("Prix fixe", "Fixed price")}
                </p>
                <p className="num mt-2 text-[34px] leading-none">
                  {t("USD 297 000", "USD 297,000")}
                </p>
              </div>
              <p className="max-w-[240px] text-[12.5px] leading-[1.6] text-muted-foreground">
                {t(
                  "Le prix inclut la construction, le bail foncier, les honoraires d’architecte et la contribution aux espaces communs. Mobilier et frais d’acquisition en supplément.",
                  "Price includes construction, the land lease, architect fees and a contribution to shared facilities. Furnishing and acquisition costs are extra."
                )}
              </p>
            </div>

            <ul className="mt-6 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3 text-[14px] leading-[1.65] text-muted-foreground">
                  <span className="mt-[9px] h-[1px] w-4 shrink-0 bg-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/reserver"
                search={{ type: "visite" }}
                className="inline-flex h-[46px] items-center justify-center rounded-[3px] bg-primary px-6 text-[11px] font-medium uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-foreground"
              >
                {t("Réserver une visite privée", "Book a private viewing")}
              </Link>
              <a
                href="#investissement"
                className="inline-flex h-[46px] items-center justify-center rounded-[3px] border border-border px-6 text-[11px] font-medium uppercase tracking-[0.16em] text-foreground transition-colors hover:border-foreground"
              >
                {t("Voir les rendements", "See the returns")}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-10 sm:grid-cols-4">
          {specs.map((spec) => (
            <div key={spec.label}>
              <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{spec.label}</p>
              <p className="mt-2 text-[15px] text-foreground">{spec.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}