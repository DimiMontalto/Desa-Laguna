import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Image } from "@/components/ui/image";
import { CONTACT, IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";
import { PHASE3_AVAILABLE_COUNT, PHASE3_COUNT, PHASE3_OPTION_COUNT } from "@/lib/villas";

export default function BayHero() {
  const { lang, t } = useLang();
  const reduce = useReducedMotion();
  const isEn = lang === "en";
  const dossierUrl = CONTACT.investorDossierUrl(t(
    "Bonjour, je souhaite recevoir le dossier investisseur de la phase 3 de Desa Laguna.",
    "Hello, I would like to receive the investor pack for Desa Laguna Phase 3."
  ));

  const stats = [
    {
      label: t("Prix d’acquisition", "Purchase price"),
      value: t("297 000 USD", "USD 297,000"),
      sub: t("Hors mobilier et frais d’acquisition", "Excludes furnishing and acquisition costs"),
    },
    {
      label: t("Villas disponibles · phase 3", "Available villas · Phase 3"),
      value: String(PHASE3_AVAILABLE_COUNT),
      sub: t(
        `${PHASE3_OPTION_COUNT} sous option sur ${PHASE3_COUNT} villas`,
        `${PHASE3_OPTION_COUNT} of ${PHASE3_COUNT} villas under option`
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
                Invest in a villa at <em className="italic">Mushroom Bay</em>.
              </>
            ) : (
              <>
                Investir dans une villa à <em className="italic">Mushroom Bay</em>.
              </>
            )}
          </h1>

          <p className="bay-lead mt-6 max-w-[40rem] text-bay-sand/85">
            {t(
              "Villas de deux chambres avec bassin privé, à une minute à pied de la plage. Bail prévu jusqu’en août 2067, à confirmer dans l’acte définitif.",
              "Two-bedroom villas with private pools, a one-minute walk from the beach. Leasehold through August 2067, subject to confirmation in the final agreement."
            )}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a href={dossierUrl} target="_blank" rel="noreferrer" className="bay-btn bay-btn--coral">
              <MessageCircle aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
              {t("Demander le dossier investisseur", "Request the investor pack")}
            </a>
            <a href={CONTACT.whatsappCall} target="_blank" rel="noreferrer" className="bay-btn bay-btn--ghost">
              {t("Planifier un appel privé", "Schedule a private call")}
            </a>
            <Link
              to="/villas"
              hash="parcelles"
              className="self-center text-sm text-bay-sand underline underline-offset-4"
            >
              {t("Voir les villas", "View the villas")}
            </Link>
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