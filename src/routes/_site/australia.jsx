import { createFileRoute, Link } from "@tanstack/react-router";
import IndicativePrice from "@/components/site/IndicativePrice";
import { getIndicativeRates } from "@/lib/exchange-rates";
import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";
import { IMG } from "@/lib/images";
import { DEFAULT_INPUTS } from "@/lib/roi";
import { pageHead } from "@/lib/seo";
import { RENTAL_MANAGEMENT_TERMS } from "@/lib/villas";

export const Route = createFileRoute("/_site/australia")({
  head: ({ match }) => pageHead("/australia", match.search.lang),
  loader: () => getIndicativeRates(),
  component: AustraliaPage,
});

function AustraliaPage() {
  const rates = Route.useLoaderData();
  const { isEn, t } = useLang();
  const price = DEFAULT_INPUTS.investment;
  const contractPrice = new Intl.NumberFormat(isEn ? "en-AU" : "fr-FR", {
    style: "currency",
    currency: "USD",
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  }).format(price);

  const considerations = [
    {
      title: t("Une villa pour vos séjours", "A villa for your Bali holidays"),
      detail: t(
        "Deux chambres avec salles de bain attenantes, une piscine privée et les espaces communs du domaine à proximité de Mushroom Bay. Nusa Lembongan est accessible en bateau depuis Bali.",
        "Two bedrooms with en-suite bathrooms, a private pool and shared estate facilities near Mushroom Bay. Nusa Lembongan is a boat ride from Bali."
      ),
      action: t("Découvrir les villas", "Explore the villas"),
      to: "/villas",
    },
    {
      title: t("Usage personnel et location", "Personal use and rental income"),
      detail: t(RENTAL_MANAGEMENT_TERMS.fr, RENTAL_MANAGEMENT_TERMS.en),
      action: t("Simuler les revenus locatifs", "Model rental income"),
      to: "/investment",
    },
    {
      title: t("Les conditions d’acquisition", "What to review before buying"),
      detail: t(
        "Les villas sont proposées en leasehold. Vérifiez la durée restante, l’échéancier, les frais d’acquisition et les conditions de location dans les documents contractuels.",
        "The villas are offered on a leasehold basis. Review the remaining term, payment schedule, acquisition costs and rental terms in the contract documents."
      ),
      action: t("Consulter les questions fréquentes", "Read the FAQ"),
      to: "/faq",
    },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-bay-lagoon text-bay-sand">
        <img
          src={IMG.bayView}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-bay-lagoon via-bay-lagoon/85 to-bay-lagoon/50" />
        <div className="container-x py-16 sm:py-24 lg:py-32">
          <p className="bay-eyebrow">Desa Laguna · Nusa Lembongan</p>
          <h1 className="bay-display mt-5 max-w-3xl text-[clamp(2.65rem,7vw,5.5rem)]">
            {t("Investir à Bali depuis l’Australie", "Invest in a Bali villa from Australia")}
          </h1>
          <p className="bay-lead mt-6 max-w-xl">
            {t(
              "Les villas avec piscine privée de la phase 3 de Desa Laguna sont proposées sur plan près de Mushroom Bay, sur l’île de Nusa Lembongan.",
              "Desa Laguna’s Phase 3 private pool villas are available off the plan near Mushroom Bay on the island of Nusa Lembongan."
            )}
          </p>

          <dl className="mt-9 max-w-xl border-y border-bay-sand/30 py-5">
            <dt className="text-sm">{t("Prix d’acquisition", "Purchase price")}</dt>
            <dd className="mt-1 text-3xl font-medium tabular-nums">{contractPrice}</dd>
            <dd className="mt-2 text-sm">
              {t("Hors mobilier et frais d’acquisition.", "Furniture and acquisition costs excluded.")}
            </dd>
            {rates && (
              <dd className="mt-2">
                <IndicativePrice rates={rates} usd={price} currency="AUD" />
              </dd>
            )}
          </dl>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row">
            <Link to="/reserver" search={{ type: "visite" }} className="bay-btn bay-btn--coral">
              {t("Réserver une visite", "Book a Visit")}
            </Link>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="bay-btn bay-btn--ghost">
              {t("Nous contacter", "Contact Us")}
            </a>
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-20">
        <h2 className="h2">{t("Préparer votre achat", "Plan your purchase")}</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {considerations.map(({ title, detail, action, to }) => (
            <article key={to} className="flex flex-col rounded-lg border border-border bg-card p-6">
              <h3 className="h3">{title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{detail}</p>
              <Link to={to} search={to === "/investment" ? { market: "au" } : undefined} className="mt-5 font-medium text-primary underline underline-offset-4">
                {action}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
