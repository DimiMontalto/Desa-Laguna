import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import FaqIndex from "@/components/faq/FaqIndex";
import FaqGroup from "@/components/faq/FaqGroup";
import NextSteps from "@/components/site/NextSteps";
import { FAQ_SECTIONS, FAQ_TOTAL } from "@/lib/faq";
import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/_site/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Desa Laguna, Nusa Lembongan" },
      {
        name: "description",
        content:
          "Soixante questions sur Desa Laguna : le projet, le leasehold, le prix de USD 297 000, la sécurisation des paiements, la construction en 18 mois, les équipements, la gestion locative Stay et les revenus locatifs.",
      },
      { property: "og:title", content: "FAQ — Desa Laguna" },
      {
        property: "og:description",
        content: "Le projet, le cadre juridique, le prix, la construction, les équipements, la location et la fiscalité.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const { lang, t } = useLang();
  const isEn = lang === "en";
  let counter = 0;

  return (
    <>
      <section className="border-b border-border bg-card py-16 sm:py-20">
        <div className="container-x">
          <p className="eyebrow">{t("Questions fréquentes", "Frequently asked questions")}</p>
          <h1 className="h2 mt-4 max-w-3xl">
            {t("Tout ce qu'il faut savoir avant d'acquérir une villa.", "Everything to know before acquiring a villa.")}
          </h1>
          <p className="lead mt-5 max-w-xl">
            {t(
              `Le projet, le cadre juridique, le prix, la construction, la vie sur place et la location : ${FAQ_TOTAL} questions, sans détour.`,
              `The project, the legal structure, the price, construction, life on site and renting: ${FAQ_TOTAL} questions, answered plainly.`
            )}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/reserver"
              search={{ type: "visite" }}
              className="btn-split"
            >
              <span>{t("Réserver maintenant", "Book now")}</span>
              <span className="btn-split__divider" aria-hidden="true" />
              <span className="btn-split__arrow" aria-hidden="true">
                <ArrowUpRight className="h-[17px] w-[17px]" strokeWidth={1.4} />
              </span>
            </Link>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <div className="container-x grid gap-14 py-16 lg:grid-cols-[minmax(0,0.26fr)_minmax(0,1fr)] lg:gap-16">
        <FaqIndex isEn={isEn} />

        <div className="space-y-12">
          {FAQ_SECTIONS.map((section, index) => {
            const startNumber = counter + 1;
            counter += section.items.length;
            return (
              <FaqGroup
                key={section.id}
                section={section}
                index={index}
                startNumber={startNumber}
                isEn={isEn}
              />
            );
          })}
        </div>
      </div>

      <NextSteps
        eyebrow={t("Continuer", "Continue")}
        title={t("Le projet en images et en plans.", "The project in pictures and plans.")}
        items={[
          {
            eyebrow: t("La villa", "The villa"),
            title: t("Drift, Pearl, Azure, Breeze, Wave", "Drift, Pearl, Azure, Breeze, Wave"),
            text: t(
              "Le plan de la phase 3, le prix tout compris et la livraison en 18 mois.",
              "The phase 3 plan, the all-inclusive price and 18-month delivery."
            ),
            cta: t("Voir la villa", "See the villa"),
            to: "/villas",
          },
          {
            eyebrow: t("Le complexe", "The complex"),
            title: t("Padel, pétanque, lounge", "Padel, pétanque, lounge"),
            text: t(
              "Les espaces partagés et les deux accès plage, réservés aux résidents.",
              "The shared spaces and the two beach accesses, reserved for residents."
            ),
            cta: t("Voir le complexe", "See the complex"),
            to: "/complexe",
          },
        ]}
      />

      <section className="bg-foreground py-16 text-background sm:py-20">
        <div className="container-x flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-primary-foreground">
              {t("Une autre question", "Another question")}
            </p>
            <h2 className="h2 mt-4 max-w-xl text-background">
              {t("Parlons de votre acquisition.", "Let's talk about your acquisition.")}
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/reserver"
              search={{ type: "visite" }}
              className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[3px] bg-primary-foreground px-6 text-[11px] font-medium uppercase tracking-[0.16em] text-foreground transition-colors hover:bg-background"
            >
              {t("Réserver maintenant", "Book now")}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[3px] border border-background/40 px-6 text-[11px] font-medium uppercase tracking-[0.16em] text-background transition-colors hover:border-background"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}