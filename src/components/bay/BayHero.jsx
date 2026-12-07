import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Image } from "@/components/ui/image";
import { CONTACT, IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";
import { PHASE3_COUNT, PHASE3_OPTION_COUNT } from "@/lib/villas";

export default function BayHero() {
  const { lang, t } = useLang();
  const reduce = useReducedMotion();
  const isEn = lang === "en";

  const stats = [
    {
      label: t("Phase 3 · prix de lancement", "Phase 3 · launch price"),
      value: t("297 000 $", "$297,000"),
    },
    {
      label: t("Phase 3 · villas exclusives", "Phase 3 · exclusive villas"),
      value: t(`${PHASE3_COUNT} villas`, `${PHASE3_COUNT} villas`),
      sub: t(
        `dont ${PHASE3_OPTION_COUNT} déjà sous option`,
        `${PHASE3_OPTION_COUNT} already under option`
      ),
    },
    {
      label: t("Durée de construction", "Construction timeline"),
      value: t("18 mois", "18 months"),
    },
  ];

  return (
    <section className="relative isolate flex min-h-[calc(100svh-92px)] flex-col overflow-hidden bg-bay-lagoon text-bay-sand">
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={IMG.bayView}
          alt={t(
            "Vue aérienne de Mushroom Bay, Nusa Lembongan",
            "Aerial view of Mushroom Bay, Nusa Lembongan"
          )}
          className="h-full w-full"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-bay-lagoon/92 via-bay-lagoon/40 to-bay-lagoon/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-bay-lagoon/70 via-bay-lagoon/10 to-transparent"
      />

      <div className="relative mx-auto flex w-full max-w-[1680px] flex-1 flex-col justify-between gap-12 px-[4vw] pb-8 pt-8 sm:pb-10">
        <div className="flex items-start justify-between gap-6">
          <p className="bay-eyebrow text-bay-sand/85">Mushroom Bay · Nusa Lembongan</p>
          <p className="bay-coord hidden text-bay-sand/70 sm:block">8°40′ S · 115°27′ E</p>
        </div>

        <div className="max-w-[54rem]">
          <span className="inline-flex items-center gap-2.5 border border-bay-sand/40 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-bay-sand/90">
            <span className="h-1.5 w-1.5 rounded-full bg-bay-coral" aria-hidden="true" />
            {t("Phase 3 · 5 villas · dernière phase", "Phase 3 · 5 villas · final phase")}
          </span>

          <h1 className="bay-display mt-6 text-[clamp(2.5rem,6.2vw,5.2rem)] text-bay-sand">
            {isEn ? (
              <>
                Your villa, one minute on foot from <em className="italic">Mushroom Bay</em>.
              </>
            ) : (
              <>
                Votre villa, à une minute à pied de <em className="italic">Mushroom Bay</em>.
              </>
            )}
          </h1>

          <p className="bay-lead mt-6 max-w-[40rem] text-bay-sand/85">
            {t(
              "Quinze villas seulement, en trois phases. Cinq restent à acquérir : deux chambres, bassin privé, jardins tropicaux et accès réservé aux résidents. Prix fixe USD 297 000, livraison en 18 mois, réservation confirmée par un premier acompte de 10 %.",
              "Fifteen villas only, in three phases. Five remain: two bedrooms, private pool, tropical gardens and resident-only access. Fixed price USD 297,000, delivered in 18 months, reservation confirmed by a first 10% deposit."
            )}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link to="/reserver" search={{ type: "visite" }} className="bay-btn bay-btn--coral">
              {t("Réserver une visite privée", "Book a private viewing")}
            </Link>
            <Link to="/villas" hash="parcelles" className="bay-btn bay-btn--ghost">
              {t(`Voir les ${PHASE3_COUNT} villas`, `See the ${PHASE3_COUNT} villas`)}
            </Link>
            <a
              href={CONTACT.whatsappCall}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 self-start border-b border-bay-sand/40 pb-1 text-[11px] uppercase tracking-[0.16em] text-bay-sand/85 transition-colors hover:border-bay-sand hover:text-bay-sand sm:ml-2"
            >
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.6} />
              {t("Réserver un appel", "Book a call")}
            </a>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-6 rounded-xl border border-bay-sand/15 bg-bay-lagoon/85 px-6 py-6 backdrop-blur-sm sm:grid-cols-3 sm:gap-8 sm:px-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="bay-coord text-bay-sand/60">{stat.label}</dt>
              <dd className="mt-2 font-ui text-[clamp(1.45rem,2vw,1.9rem)] font-medium leading-tight text-bay-sand">
                {stat.value}
                {stat.sub && (
                  <span className="mt-1.5 block font-ui text-[12.5px] font-normal leading-snug text-bay-sand/65">
                    {stat.sub}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}