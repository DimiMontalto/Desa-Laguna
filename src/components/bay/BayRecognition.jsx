import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export default function BayRecognition() {
  const { t } = useLang();

  const mentions = [
    {
      source: "Tripadvisor",
      metric: t("N°3 des 12 activités", "No. 3 of 12 things to do"),
      quote: t(
        "« Le sable y est plus doux qu'ailleurs à Bali. La baignade est excellente, l'eau cristalline. »",
        "\u201cThe sand at Mushroom Beach tends to be softer. The swimming is great, crystal clear water.\u201d"
      ),
      detail: t("480 avis voyageurs · note 3,7/5", "480 traveller reviews · 3.7/5 rating"),
      href: "https://www.tripadvisor.com/Attraction_Review-g1137831-d12793369-Reviews-Mushroom_Beach-Nusa_Lembongan_Bali.html",
    },
    {
      source: "Lonely Planet",
      metric: t("Baie remarquable", "Notable bay"),
      quote: t(
        "« Cette belle baie, baptisée Mushroom Bay d'après les coraux en forme de champignon au large, offre un croissant de plage blanche et lumineuse. »",
        "\u201cThis beautiful bay, unofficially named Mushroom Bay after the mushroom corals offshore, has a crescent of bright white beach.\u201d"
      ),
      detail: t("Pantai Tanjung Sanghyang", "Pantai Tanjung Sanghyang"),
      href: "https://www.lonelyplanet.com/points-of-interest/pantai-tanjung-sanghyang/1224473",
    },
    {
      source: "The Lembongan Traveller",
      metric: t("Parmi les plus baignables", "Among the most swimmable"),
      quote: t(
        "« Mushroom Bay est l'une des plages les plus sûres et les plus agréables pour se baigner de Nusa Lembongan. »",
        "\u201cMushroom Bay is one of the safest and most swimmable beaches on Nusa Lembongan.\u201d"
      ),
      detail: t("Guide de l'île", "Island guide"),
      href: "https://www.thelembongantraveller.com/explore-mushroom-bay/",
    },
    {
      source: "Darsan Lembongan",
      metric: t("Eaux calmes et peu profondes", "Calm, shallow water"),
      quote: t(
        "« Mushroom Bay est connue pour ses eaux calmes et peu profondes : baignade, paddle et kayak y sont idéals. »",
        "\u201cMushroom Bay is known for its calm, shallow waters, making it an ideal beach for swimming, paddleboarding, and kayaking.\u201d"
      ),
      detail: t("Guide de l'île", "Island guide"),
      href: "https://darsanlembongan.com/article/mushroom-bay-nusa-lembongan-%E2%80%93-a-tranquil-beach-escape",
    },
    {
      source: "Darsan Lembongan",
      metric: t("Départ des bateaux", "Boat departure point"),
      quote: t(
        "« C'est aussi le principal point de départ des bateaux vers Nusa Ceningan et Nusa Penida : on arrive et on repart directement depuis la baie. »",
        "\u201cIt's also the main departure point for boat tours to Nusa Ceningan and Nusa Penida.\u201d"
      ),
      detail: t("Navettes et excursions", "Shuttles and tours"),
      href: "https://darsanlembongan.com/article/mushroom-bay-nusa-lembongan-%E2%80%93-a-tranquil-beach-escape",
    },
    {
      source: "Bali Gasm",
      metric: t("Baie abritée", "Sheltered bay"),
      quote: t(
        "« Une baie abritée de sable blanc, sur la côte ouest, à l'eau douce et au va-et-vient des bateaux à la mi-journée. »",
        "\u201cA sheltered white-sand bay on the west coast with gentle water and midday boat traffic.\u201d"
      ),
      detail: t("Baignade et bateaux", "Swimming and boats"),
      href: "https://baligasm.com/destinations/nusa-lembongan/mushroom-bay",
    },
  ];

  const photos = [
    {
      src: "https://media.base44.com/images/public/6b111fdd572032ac4ff74f0e/43fb60fdd2f70443d5e5f0b89a716c35_generated_image.png",
      alt: t("Vue aérienne de la baie en croissant de Mushroom Bay", "Aerial view of the crescent of Mushroom Bay"),
    },
    {
      src: "https://media.base44.com/images/public/6b111fdd572032ac4ff74f0e/e76efec22639a6b134f7689685d81931_generated_image.png",
      alt: t("Le sable blanc et les bateaux de Mushroom Bay", "The white sand and boats of Mushroom Bay"),
    },
    {
      src: IMG.bay,
      alt: t("L'eau turquoise de Mushroom Bay", "The turquoise water of Mushroom Bay"),
    },
  ];

  return (
    <section className="border-y border-border bg-background py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1680px] px-[4vw]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <p className="bay-eyebrow text-bay-lagoon-mid">
            {t("La baie, vue d'ailleurs", "The bay, seen from elsewhere")}
          </p>
          <p className="max-w-[30rem] text-[13px] leading-[1.7] text-muted-foreground">
            {t(
              "Mushroom Bay est citée parmi les plus belles plages de Nusa Lembongan par la presse voyage et les guides.",
              "Mushroom Bay is listed among the finest beaches of Nusa Lembongan by travel press and guides."
            )}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px border-t border-border sm:grid-cols-3">
          {mentions.map((mention, index) => (
            <a
              key={`${mention.source}-${index}`}
              href={mention.href}
              target="_blank"
              rel="noreferrer"
              className={`group flex flex-col gap-4 py-7 transition-colors hover:bg-bay-sand/40 sm:px-7 ${
                index === mentions.length - 1 ? "border-b-0" : "border-b"
              } border-border ${index % 3 === 0 ? "sm:pl-0" : ""} ${
                index % 3 === 2 ? "sm:border-r-0 sm:pr-0" : "sm:border-r"
              } ${index < 3 ? "sm:border-b" : "sm:border-b-0"}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="bay-coord text-bay-lagoon">{mention.source}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-bay-lagoon-mid transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </div>
              <p className="font-heading text-[clamp(1.15rem,1.5vw,1.45rem)] font-light leading-[1.35] tracking-[-0.01em] text-bay-ink">
                {mention.quote}
              </p>
              <div className="mt-auto flex flex-col gap-1">
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-bay-coral">
                  {mention.metric}
                </span>
                <span className="text-[12.5px] text-muted-foreground">{mention.detail}</span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {photos.map((photo) => (
            <figure key={photo.src} className="overflow-hidden bg-bay-sand">
              <Image src={photo.src} alt={photo.alt} className="aspect-[4/3] w-full object-cover" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}