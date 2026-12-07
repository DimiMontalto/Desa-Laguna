import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export default function BayContact() {
  const { t } = useLang();

  const rows = [
    { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { label: "WhatsApp", value: CONTACT.phoneDisplay, href: CONTACT.whatsapp, external: true },
    {
      label: t("Adresse", "Address"),
      value: `Mushroom Bay, ${t("Nusa Lembongan, Bali, Indonésie", "Nusa Lembongan, Bali, Indonesia")}`,
    },
  ];

  return (
    <section id="contact" className="scroll-mt-24 bg-bay-sand-deep py-[14vh]">
      <div className="mx-auto w-full max-w-[1680px] px-[4vw]">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="bay-eyebrow text-bay-lagoon-mid">{t("Parlons-en", "Let's connect")}</p>
            <h2 className="bay-display mt-5 text-[clamp(2.6rem,6vw,5.4rem)] text-bay-lagoon">
              {t("Votre évasion insulaire.", "Your island escape.")}
              <br />
              <em className="italic">
                {t("Votre prochain investissement.", "Your next investment.")}
              </em>
            </h2>
            <p className="bay-lead mt-7 max-w-[34rem] text-bay-ink">
              {t(
                "Découvrez Desa Laguna, explorez nos villas et nos opportunités d'investissement, et laissez notre équipe vous accompagner à chaque étape de votre acquisition.",
                "Discover Desa Laguna, explore our villas and investment opportunities, and let our team guide you through every step of your ownership journey."
              )}
            </p>

            <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link to="/reserver" search={{ type: "visite" }} className="bay-btn bay-btn--coral">
                {t("Réserver une visite privée", "Book a private viewing")}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="bay-btn bay-btn--outline"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                {t("Nous contacter", "Contact us")}
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <dl>
              {rows.map((row) => (
                <div key={row.label} className="border-t border-bay-lagoon/25 py-5">
                  <dt className="bay-coord text-bay-lagoon-mid">{row.label}</dt>
                  <dd className="mt-2 font-heading text-[1.35rem] font-light leading-snug text-bay-lagoon">
                    {row.href ? (
                      <a
                        href={row.href}
                        {...(row.external ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="transition-opacity hover:opacity-70"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 flex items-start gap-3 font-ui text-[14px] italic leading-[1.6] text-bay-lagoon-mid">
              <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-bay-coral" aria-hidden="true" />
              {t(
                "Réponse sous 24 h. Visites sur rendez-vous, du lundi au samedi.",
                "Reply within 24 hours. Viewings by appointment, Monday to Saturday."
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}