import { Image } from "@/components/ui/image";
import SectionHead from "@/components/site/SectionHead";
import { useLang } from "@/lib/i18n";

export default function Gallery() {
  const { t } = useLang();

  const photos = [
    {
      src: "/images/villa-a.jpg",
      alt: t(
        "Cuisine ouverte et îlot central d'une villa livrée à Desa Laguna",
        "Open kitchen and central island in a delivered Desa Laguna villa"
      ),
      span: "sm:col-span-2 aspect-[16/9]",
    },
    {
      src: "/images/villa-b.jpg",
      alt: t(
        "Plan de travail, rangements en teck et réfrigérateur encastré",
        "Worktop, teak storage and built-in fridge"
      ),
      span: "aspect-[4/3]",
    },
    {
      src: "/images/villa-c.jpg",
      alt: t("Détail de la cuisine et des matériaux naturels", "Kitchen detail and natural materials"),
      span: "aspect-[4/3]",
    },
    {
      src: "/images/villa-d.jpg",
      alt: t("Îlot central ouvert sur la piscine privée", "Central island opening onto the private pool"),
      span: "aspect-[4/3]",
    },
    {
      src: "/images/villa-e.jpg",
      alt: t("Chambre et balcon d'une villa livrée", "Bedroom and balcony of a delivered villa"),
      span: "aspect-[4/3]",
    },
    {
      src: "/images/villa-f.jpg",
      alt: t(
        "Intérieur d'une villa du domaine, lumière naturelle",
        "Interior of an estate villa, natural light"
      ),
      span: "sm:col-span-2 aspect-[16/9]",
    },
  ];

  return (
    <section id="galerie" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHead
            eyebrow={t("La villa, en vrai", "The villa, for real")}
            title={t(
              "Ce qui est livré, vous pouvez le visiter.",
              "What is delivered, you can walk through."
            )}
            intro={t(
              "Ces photographies sont celles d'une villa du domaine, livrée en phase 1 et aujourd'hui louée à la nuit. La phase 3 reprend les mêmes matériaux, les mêmes artisans, la même exigence.",
              "These photographs show an estate villa, delivered in phase 1 and now rented by the night. Phase 3 uses the same materials, the same craftsmen, the same standard."
            )}
          />
          <p className="shrink-0 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {t("Villa Dune · Phase 1", "Villa Dune · Phase 1")}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <figure key={photo.src} className={`relative overflow-hidden rounded-[12px] bg-secondary ${photo.span}`}>
              <Image src={photo.src} alt={photo.alt} className="h-full w-full object-cover" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}