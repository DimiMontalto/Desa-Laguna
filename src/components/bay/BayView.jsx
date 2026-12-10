import { motion, useReducedMotion } from "framer-motion";
import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";
import { ESTATE_VILLA_COUNT } from "@/lib/villas";

export default function BayView() {
  const { lang, t } = useLang();
  const reduce = useReducedMotion();
  const isEn = lang === "en";

  const facts = [
    { label: t("Accès à la plage", "Beach access"), value: t("À pied", "On foot") },
    { label: t("Villas au total, sur trois phases", "Villas across three phases"), value: ESTATE_VILLA_COUNT },
    { label: t("Depuis Sanur (bateau)", "From Sanur (boat)"), value: "30 min" },
    { label: t("Baie abritée", "Sheltered bay"), value: t("Eau calme", "Calm water") },
  ];

  return (
    <section className="bg-bay-sand py-[14vh]">
      <div className="mx-auto w-full max-w-[1680px] px-[4vw]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.figure
            className="relative lg:col-span-7"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={IMG.bayView}
              alt={t("Mushroom Bay et son sable blanc", "Mushroom Bay and its white sand")}
              className="aspect-[3/2] w-full object-cover"
            />
            <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-bay-sand/70 bg-bay-lagoon/30">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-bay-sand" aria-hidden="true">
                <path d="M12 3 L15 14 L12 12 L9 14 Z" fill="currentColor" />
                <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
              </svg>
              <span className="sr-only">N</span>
            </span>
          </motion.figure>

          <div className="lg:col-span-5 lg:pl-4">
            <p className="bay-eyebrow text-bay-lagoon-mid">{t("La vue", "The view")}</p>
            <h2 className="bay-h2 mt-5 text-bay-lagoon">
              {isEn ? (
                <>
                  The bay, right in <em className="italic">front</em>.
                </>
              ) : (
                <>
                  La baie, juste en <em className="italic">face</em>.
                </>
              )}
            </h2>
            <p className="bay-lead mt-6 max-w-[34rem] text-bay-ink">
              {t(
                "Mushroom Bay dessine un croissant de sable blanc protégé par les falaises. L'eau y reste calme, les bateaux traditionnels mouillent au large, et la lumière tombe sur les cocotiers en fin de journée.",
                "Mushroom Bay draws a crescent of white sand sheltered by the cliffs. The water stays calm, traditional boats anchor offshore, and the light falls through the coconut palms at the end of the day."
              )}
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-x-8">
              {facts.map((fact) => (
                <div key={fact.label} className="border-t border-bay-lagoon/25 py-5">
                  <dd className="bay-display text-[clamp(1.8rem,2.6vw,2.5rem)] text-bay-lagoon">
                    {fact.value}
                  </dd>
                  <dt className="bay-coord mt-2 text-bay-lagoon-mid">{fact.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}