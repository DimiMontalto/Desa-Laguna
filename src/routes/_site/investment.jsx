import { useEffect, useState } from "react";
import { createFileRoute, Link, useRouterState } from "@tanstack/react-router";
import IndicativePrice from "@/components/site/IndicativePrice";
import Investment from "@/components/site/Investment";
import InvestmentCalculator from "@/components/site/InvestmentCalculator";
import InvestmentCurrency from "@/components/site/InvestmentCurrency";
import PaymentPlan from "@/components/site/PaymentPlan";
import { createCurrencyView, currencyCode, normalizeMarket, preferredCurrency } from "@/lib/currency";
import { getIndicativeRates } from "@/lib/exchange-rates";
import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";
import { DEFAULT_INPUTS } from "@/lib/roi";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/investment")({
  validateSearch: (search) => ({
    currency: currencyCode(search.currency),
    market: normalizeMarket(search.market),
  }),
  loader: () => getIndicativeRates(),
  head: ({ match }) => pageHead("/investment", match.search.lang),
  component: InvestmentPage,
});

function InvestmentPage() {
  const { isEn, t } = useLang();
  const rates = Route.useLoaderData();
  const { currency, market } = Route.useSearch();
  const navigate = Route.useNavigate();
  const hash = useRouterState({ select: (state) => state.location.hash });
  const [locales, setLocales] = useState([]);
  useEffect(() => {
    setLocales(window.navigator.languages ?? []);
  }, []);

  const requestedCurrency = preferredCurrency(currency, market, locales, isEn);
  const currencyView = createCurrencyView(requestedCurrency, rates, isEn);

  function selectCurrency(code) {
    navigate({
      search: (previous) => ({ ...previous, currency: code }),
      hash,
      replace: true,
      resetScroll: false,
    });
  }

  return (
    <>
      <section className="bg-bay-lagoon py-14 text-bay-sand sm:py-20">
        <div className="container-x">
          <p className="bay-eyebrow">{t("Desa Laguna · Phase 3", "Desa Laguna · Phase 3")}</p>
          <h1 className="bay-display mt-4 max-w-3xl text-[clamp(2.75rem,6vw,5rem)]">
            {t("Investir à Mushroom Bay", "Investing in Mushroom Bay")}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-bay-sand/85">
            {t(
              "Villas avec piscine privée à partir de 297 000 USD, hors mobilier et frais d’acquisition. Comparez les scénarios de location et consultez les étapes d’acquisition.",
              "Private pool villas from USD 297,000, excluding furnishing and acquisition costs. Compare rental scenarios and review the purchase process."
            )}
          </p>
          <div className="mt-3 text-bay-sand/85">
            <IndicativePrice rates={rates} usd={DEFAULT_INPUTS.investment} currency={currencyView.currency} />
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/reserver" search={{ type: "visite" }} className="bay-btn bay-btn--coral">{t("Réserver une visite", "Book a Visit")}</Link>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="bay-btn bay-btn--ghost">{t("Nous contacter", "Contact Us")}</a>
          </div>
          <div className="mt-5 flex flex-wrap gap-5">
            <Link to="/investment" search={true} hash="simulateur" className="text-sm text-bay-sand underline underline-offset-4">
              {t("Simuler le rendement", "Calculate rental returns")}
            </Link>
            <Link to="/brochure" className="text-sm text-bay-sand underline underline-offset-4">
              {t("Demander le dossier investisseur", "Request the investment brochure")}
            </Link>
          </div>
        </div>
      </section>
      <Investment currencyView={currencyView} />
      <InvestmentCalculator
        currencyView={currencyView}
        currencyControls={
          <InvestmentCurrency
            view={currencyView}
            requestedCurrency={requestedCurrency}
            rates={rates}
            onChange={selectCurrency}
          />
        }
      />
      <PaymentPlan />
    </>
  );
}
