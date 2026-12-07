import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";
import { PHASE3_COUNT } from "@/lib/villas";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 17.4 17.4" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full">
      <path
        d="M11.3517 1.52148L14.1053 4.6806C15.9753 6.82906 15.9753 10.3126 14.1053 12.4611L11.3517 15.6202"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeMiterlimit="10"
        opacity="0.97"
      />
      <path
        d="M15.5039 8.62988L1.07414 8.62988"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeMiterlimit="10"
      />
    </svg>
  );
}

export default function Hero() {
  const { t } = useLang();

  const photos = [
    {
      src: IMG.exterior,
      alt: t(
        "Villa de la phase 3 à Desa Laguna et son bassin privé au crépuscule",
        "A phase 3 villa at Desa Laguna and its private pool at dusk"
      ),
    },
    {
      src: IMG.living,
      alt: t("Séjour ouvert d'une villa Desa Laguna", "Open living room of a Desa Laguna villa"),
    },
    {
      src: IMG.bedroom,
      alt: t("Chambre d'une villa Desa Laguna", "Bedroom of a Desa Laguna villa"),
    },
  ];

  const [cover, ...strip] = photos;

  const features = [
    t("Deux chambres + bassin privé", "Two bedrooms + private pool"),
    t("À 1 minute à pied de la plage", "1 minute on foot from the beach"),
    t("Livré en 18 mois", "Delivered in 18 months"),
  ];

  return (
    <section className="overflow-hidden bg-background" aria-label="Desa Laguna — phase 3">
      <div className="px-5 pb-24 pt-12 md:px-10 md:pb-32 md:pt-24">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-x-10">
          {/* Eyebrow */}
          <div className="order-1 md:col-span-7 md:col-start-1 md:row-start-1">
            <div className="flex items-center gap-4">
              <span className="rise h-px w-12 bg-primary/40" aria-hidden="true" />
              <p className="text-[11.5px] font-medium uppercase tracking-[0.24em] text-foreground md:text-[12px]">
                {t(
                  "Phase 3 · dernière phase · 5 villas sur 15",
                  "Phase 3 · final phase · 5 of 15 villas"
                )}
              </p>
            </div>
          </div>

          {/* Cover photo — bleeds to the right edge on desktop */}
          <div className="order-2 -mx-5 md:order-none md:col-span-5 md:col-start-8 md:row-span-2 md:row-start-1 md:mx-0 md:-mr-10">
            <div className="reveal-veil aspect-[4/5] h-full overflow-hidden bg-secondary md:aspect-auto">
              <Image src={cover.src} alt={cover.alt} className="h-full w-full object-cover" />
            </div>
          </div>

          {/* Manifesto */}
          <div className="order-3 md:col-span-7 md:col-start-1 md:row-start-2">
            <h1 className="font-heading text-[clamp(3.25rem,15vw,4.5rem)] font-normal leading-[0.92] tracking-[-0.03em] md:text-[clamp(4rem,9.2vw,9.25rem)]">
              <span className="rise block">{t("Cinq villas.", "Five villas.")}</span>
              <span className="rise rise-1 block">{t("Puis plus", "Then")}</span>
              <span className="rise rise-2 block italic text-primary">
                {t("aucune.", "none.")}
              </span>
            </h1>

            <p className="rise rise-3 mt-8 max-w-[34rem] text-[17px] leading-[1.55] text-muted-foreground md:mt-10 md:text-[20px]">
              {t(
                "Cinq villas deux chambres, bassin privé et jardin clos, à 1 minute à pied du sable de Mushroom Bay par un chemin privé — les dernières du domaine. Livraison en 18 mois ; les dix premières villas sont déjà vendues, les premières louées à 87 % d'occupation.",
                "Five two-bedroom villas with a private pool and walled garden, 1 minute on foot from the sand of Mushroom Bay along a private path — the last of the estate. Delivered in 18 months; the ten previous villas are already sold, the first ones let at 87% occupancy."
              )}
            </p>

            <p className="rise rise-3 mt-4 max-w-[34rem] text-[14px] leading-[1.6] text-muted-foreground/80 md:text-[15px]">
              {t(
                "Un domaine clos de quinze villas : jardins tropicaux plantés, court de padel, pétanque et lounge réservés aux résidents, eau filtrée et dessalée sur place.",
                "A gated estate of fifteen villas: planted tropical gardens, padel court, pétanque and lounge reserved for residents, water filtered and desalinated on site."
              )}
            </p>

            <div className="rise rise-4 mt-10 flex flex-col items-stretch gap-5 md:mt-12 md:flex-row md:items-center md:gap-8">
              <Link
                to="/reserver"
                search={{ type: "visite" }}
                className="group inline-flex h-[60px] items-center justify-center gap-5 bg-primary px-9 text-[12.5px] font-medium uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-primary/90 md:h-16 md:justify-start"
              >
                <span>{t("Réserver une visite privée", "Book a private viewing")}</span>
                <span className="w-[17px] shrink-0 transition-transform duration-300 group-hover:translate-x-1.5">
                  <ArrowIcon />
                </span>
              </Link>

              <Link
                to="/villas"
                hash="parcelles"
                className="text-center text-[12px] uppercase tracking-[0.18em] text-foreground underline decoration-primary/40 decoration-1 underline-offset-8 transition-colors hover:decoration-primary hover:decoration-2 md:text-left md:text-[13px]"
              >
                {t(`Voir les ${PHASE3_COUNT} villas`, `See the ${PHASE3_COUNT} villas`)}
              </Link>
            </div>
          </div>
        </div>

        {/* Proof line */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-border border-t border-border md:mt-24 md:grid-cols-3 md:divide-x md:divide-y-0">
          {features.map((feature, i) => (
            <div key={feature} className="flex items-baseline gap-4 py-6 md:block md:py-8 md:pr-8">
              <span className="text-[11px] tracking-[0.2em] text-muted-foreground">
                0{i + 1}
              </span>
              <p className="font-heading text-[22px] leading-tight md:mt-3 md:text-[28px]">{feature}</p>
            </div>
          ))}
        </div>

        {/* Staggered photo strip */}
        <div className="mt-16 grid grid-cols-1 gap-4 md:mt-24 md:grid-cols-12 md:gap-x-10">
          <figure className="aspect-[4/5] overflow-hidden bg-secondary md:col-span-5 md:aspect-[3/4]">
            <Image src={strip[0].src} alt={strip[0].alt} className="h-full w-full object-cover" />
          </figure>
          <figure className="aspect-[4/3] overflow-hidden bg-secondary md:col-span-6 md:col-start-7 md:mt-24">
            <Image src={strip[1].src} alt={strip[1].alt} className="h-full w-full object-cover" />
          </figure>
        </div>
      </div>
    </section>
  );
}