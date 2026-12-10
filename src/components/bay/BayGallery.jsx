import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/images";
import BayPhasesPanel from "@/components/bay/BayPhasesPanel";
import { useLang } from "@/lib/i18n";

export default function BayGallery() {
  const { lang, t } = useLang();
  const isEn = lang === "en";

  const photos = [
    {
      src: IMG.exterior,
      alt: t(
        "Villa de la phase 3 à Desa Laguna et sa piscine privée au crépuscule",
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

  return (
    <section className="bg-bay-sand pb-[7vh]">
      <div className="mx-auto w-full max-w-[1680px] px-[4vw]">
        <div className="flex flex-wrap items-end justify-between gap-6 pt-[8vh]">
          <div>
            <p className="bay-eyebrow text-bay-lagoon-mid">{t("La villa", "The villa")}</p>
            <h2 className="bay-h2 mt-4 max-w-[24ch] text-bay-lagoon">
              {isEn ? (
                <>
                  Two bedrooms, a private pool, a walled <em className="italic">garden</em>.
                </>
              ) : (
                <>
                  Deux chambres, une piscine privée, un jardin <em className="italic">clos</em>.
                </>
              )}
            </h2>
          </div>

          <Link
            to="/villas"
            className="inline-flex items-center gap-2 border-b border-bay-lagoon pb-1 text-[11px] uppercase tracking-[0.18em] text-bay-lagoon transition-opacity hover:opacity-70"
          >
            {t("Voir la villa en détail", "Explore the villa")}
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </Link>
        </div>

        <BayPhasesPanel />

        <div className="hero-strip">
          {photos.map((photo, index) => (
            <div key={photo.src} className={index === 1 ? "hero-photo--mid" : ""}>
              <figure className="hero-frame">
                <Image src={photo.src} alt={photo.alt} className="h-full w-full object-top" />
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}