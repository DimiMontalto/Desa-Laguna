import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Waves, Droplets, Trees, Dumbbell, Armchair, ShieldCheck, Gift } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";

const icons = [Droplets, Waves, Trees, Dumbbell, Armchair, ShieldCheck];

export default function BayComplex() {
  const { lang, t } = useLang();
  const reduce = useReducedMotion();
  const isEn = lang === "en";

  const features = [
    {
      title: t("Bassin privé", "Private pool"),
      text: t(
        "Chaque villa a son bassin privé, tourné vers le jardin clos.",
        "Every villa has its own private pool, facing the walled garden."
      ),
    },
    {
      title: t("Les pieds dans la baie", "On the bay"),
      text: t(
        "Une minute à pied entre la porte et le sable par un chemin privé, cent mètres du cœur du domaine.",
        "One minute on foot between your door and the sand along a private path, a hundred metres from the complex."
      ),
    },
    {
      title: t("Jardins tropicaux", "Tropical gardens"),
      text: t(
        "Cocotiers, palmiers et arbres centenaires, allées plantées entre les villas.",
        "Coconut palms, palms and century-old trees, planted paths between the villas."
      ),
    },
    {
      title: t("Court de padel", "Padel court"),
      text: t("Un terrain privé, réservé aux résidents.", "A private court, reserved for residents."),
    },
    {
      title: t("Lounge partagé", "Shared lounge"),
      text: t("Un pavillon central pour recevoir, au calme.", "A central pavilion for entertaining, quietly."),
    },
    {
      title: t("Espace communautaire privé", "Private community space"),
      text: t(
        "Accès réservé aux résidents et à leurs invités : padel, pétanque, lounge, barbecue et jardins, sur badge nominatif.",
        "Resident-only access, guests included: padel, pétanque, lounge, barbecue and gardens, on a named badge."
      ),
      featured: true,
    },
  ];

  return (
    <section className="bg-bay-lagoon py-[16vh] text-bay-sand">
      <div className="mx-auto w-full max-w-[1680px] px-[4vw]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="bay-eyebrow text-bay-sand/60">{t("Le complexe", "The complex")}</p>
            <h2 className="bay-h2 mt-5 text-bay-sand">
              {isEn ? (
                <>
                  Fifteen villas, one single <em className="italic">estate</em>.
                </>
              ) : (
                <>
                  Quinze villas, un seul <em className="italic">domaine</em>.
                </>
              )}
            </h2>
          </div>
          <p className="bay-lead text-bay-sand/75 lg:col-span-5">
            {t(
              "Desa Laguna n'est pas une résidence de plus : c'est un domaine clos de quinze villas, construit en trois phases, où tout est à deux minutes à pied — le padel, la pétanque, le lounge et la plage. Mushroom Bay, l'une des plus belles plages de l'île de Lembongan, s'atteint directement en bateau depuis Bali.",
              "Desa Laguna is not just another residence: it is a gated estate of fifteen villas, built in three phases, where everything is two minutes on foot — padel, pétanque, the lounge and the beach. Mushroom Bay, one of the most beautiful beaches on Lembongan island, is reached directly by boat from Bali."
            )}
          </p>
        </div>

        <motion.figure
          className="mt-12"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={IMG.complexAerial}
            alt={t("Vue aérienne du domaine Desa Laguna", "Aerial view of the Desa Laguna estate")}
            className="aspect-[4/3] w-full object-cover lg:aspect-[21/9]"
          />
        </motion.figure>

        <div className="mt-5 flex justify-end">
          <Link
            to="/complexe"
            className="inline-flex items-center gap-2 border-b border-bay-coral pb-1 text-[11px] uppercase tracking-[0.18em] text-bay-coral transition-opacity hover:opacity-70"
          >
            {t("Visiter le domaine", "Visit the estate")}
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </Link>
        </div>

        <div className="mt-16 grid gap-px bg-bay-sand/20 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = icons[index];
            return (
              <div
                key={feature.title}
                className={`relative p-7 lg:p-9 ${
                  feature.featured ? "bg-bay-lagoon-mid ring-1 ring-inset ring-bay-coral/50" : "bg-bay-lagoon"
                }`}
              >
                {feature.featured && <span className="absolute inset-x-0 top-0 h-[3px] bg-bay-coral" />}
                <div className="flex items-start justify-between gap-4">
                  <Icon
                    className={`h-8 w-8 ${feature.featured ? "text-bay-coral" : "text-bay-sand"}`}
                    strokeWidth={1.25}
                  />
                  <span className={`bay-coord ${feature.featured ? "text-bay-coral" : "text-bay-sand/40"}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3
                  className={`mt-6 font-heading font-light leading-tight text-bay-sand ${
                    feature.featured ? "text-[1.85rem]" : "text-[1.5rem]"
                  }`}
                >
                  {feature.title}
                </h3>
                <p
                  className={`mt-2 font-ui text-[15px] leading-[1.6] ${
                    feature.featured ? "text-bay-sand/85" : "text-bay-sand/70"
                  }`}
                >
                  {feature.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 border-t border-bay-sand/20 pt-7">
          <p className="bay-eyebrow text-bay-sand/50">{t("Chaque villa en bref", "Each villa at a glance")}</p>
          <div className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
            {[
              { fr: "2 chambres", en: "2 bedrooms" },
              { fr: "Cuisine équipée", en: "Fitted kitchen" },
              { fr: "2 salles de bain + 1 WC", en: "2 bathrooms + 1 WC" },
              { fr: "Séjour ouvert", en: "Open living area" },
              { fr: "Bassin privé", en: "Private pool" },
              { fr: "Jardin clos", en: "Walled garden" },
            ].map((item) => (
              <span key={item.en} className="text-[13px] text-bay-sand/80">
                {t(item.fr, item.en)}
              </span>
            ))}
          </div>
          <p className="mt-4 flex items-center gap-2.5 text-[13px] text-bay-coral">
            <Droplets className="h-3.5 w-3.5" strokeWidth={1.6} />
            {t(
              "Eau filtrée et dessalée sur place, stockée en citerne.",
              "Water filtered and desalinated on site, stored in a cistern."
            )}
          </p>

          <p className="mt-6 flex items-start gap-2.5 border-t border-bay-sand/20 pt-5 text-[13px] leading-[1.6] text-bay-sand">
            <Gift className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bay-coral" strokeWidth={1.6} />
            {t(
              "Pour toute acquisition : 8 jours offerts dans l'une des résidences Desa Laguna pendant la construction, à prendre en une ou deux fois.",
              "With every purchase: 8 days offered in one of the Desa Laguna residences during construction, taken in one or two stays."
            )}
          </p>
        </div>
      </div>
    </section>
  );
}