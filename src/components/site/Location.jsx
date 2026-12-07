import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import LocationMap from "@/components/site/LocationMap";
import { useLang } from "@/lib/i18n";

const MAPS_URL = "https://maps.app.goo.gl/SzVHraQJaeoumtYF7";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.9, ease: [0.2, 0.7, 0.2, 1] },
};

export default function Location() {
  const { t } = useLang();

  const facts = [
    { num: "30", unit: "m", label: t("plage de Mushroom Bay", "Mushroom Bay beach") },
    { num: "30", unit: "min", label: t("depuis Bali (Sanur)", "from Bali (Sanur)") },
    { num: "24", unit: "h", label: t("sécurité du domaine", "estate security") },
  ];

  return (
    <section
      id="localisation"
      className="relative isolate scroll-mt-24 overflow-hidden bg-primary py-20 text-primary-foreground sm:py-28"
    >
      <div className="container-x">
        <motion.div {...reveal}>
          <p className="eyebrow text-secondary/90">{t("Nous trouver", "Find us")}</p>

          <h2 className="mt-5 font-heading text-[clamp(2.5rem,6.4vw,5.5rem)] font-light leading-[1.02] tracking-[-0.025em]">
            Mushroom Bay,
            <br />
            <span className="italic text-secondary">Nusa Lembongan.</span>
          </h2>

          <div className="mt-9 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-[470px] text-[16.5px] leading-[1.72] text-primary-foreground/75">
              {t(
                "Trente minutes de bateau depuis Sanur, puis deux minutes à pied depuis le débarcadère. Le domaine s'ouvre sur la baie, entre les restaurants de plage et les départs de plongée.",
                "Thirty minutes by boat from Sanur, then a two-minute walk from the landing point. The estate opens onto the bay, between the beach restaurants and the dive departures."
              )}
            </p>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex w-fit shrink-0 items-center gap-2 border-b border-secondary/50 pb-2 text-[11.5px] font-medium uppercase tracking-[0.22em] text-secondary transition-colors hover:border-primary-foreground hover:text-primary-foreground"
            >
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
              {t("Ouvrir dans Google Maps", "Open in Google Maps")}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.6, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative z-0 mt-12 h-[360px] w-full overflow-hidden bg-primary sm:mt-16 sm:h-[520px] lg:h-[600px]"
      >
        <LocationMap label={t("Desa Laguna — Mushroom Bay", "Desa Laguna — Mushroom Bay")} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/10 to-primary" />
      </motion.div>

      <div className="container-x">
        <div className="grid grid-cols-1 border-t border-secondary/30 sm:grid-cols-3">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="border-b border-secondary/20 py-6 sm:border-b-0 sm:border-l sm:border-secondary/25 sm:px-8 sm:first:border-l-0 sm:first:pl-0"
            >
              <p className="font-heading text-[clamp(2.5rem,4.4vw,4.25rem)] font-light leading-none tracking-[-0.02em] text-secondary">
                {fact.num}
                <span className="ml-1 text-[0.42em] tracking-[0.04em]">{fact.unit}</span>
              </p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-primary-foreground/65">
                {fact.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-[13px] leading-[1.7] text-primary-foreground/65">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-secondary" strokeWidth={1.5} />
            {t(
              "Desa Laguna, Mushroom Bay, Nusa Lembongan, Bali, Indonésie.",
              "Desa Laguna, Mushroom Bay, Nusa Lembongan, Bali, Indonesia."
            )}
          </p>
          <Link
            to="/reserver"
            search={{ type: "visite" }}
            className="inline-flex h-[54px] w-full items-center justify-center rounded-[3px] bg-secondary px-8 text-[11.5px] font-medium uppercase tracking-[0.22em] text-primary transition-colors hover:bg-secondary/85 sm:w-fit"
          >
            {t("Réserver une visite", "Book a viewing")}
          </Link>
        </div>
      </div>
    </section>
  );
}