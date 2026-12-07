import { useState } from "react";
import SectionHead from "@/components/site/SectionHead";
import { useLang } from "@/lib/i18n";

const investment = [
  { fr: "Construction", en: "Construction", amount: 235000 },
  { fr: "Bail foncier", en: "Land lease", amount: 35000 },
  { fr: "Architecte", en: "Architect", amount: 7000 },
  { fr: "Espaces communs", en: "Shared facilities", amount: 20000 },
];

const scenarios = [
  {
    key: "70",
    label: "70 %",
    captionFr: "Basse saison",
    captionEn: "Low season",
    nights: 256,
    gross: 76800,
    cost: 44770,
    net: 32030,
    payback: 9.3,
    roi: 10.8,
  },
  {
    key: "80",
    label: "80 %",
    captionFr: "Scénario médian",
    captionEn: "Median scenario",
    nights: 292,
    gross: 87600,
    cost: 49930,
    net: 37670,
    payback: 7.9,
    roi: 12.7,
  },
  {
    key: "90",
    label: "90 %",
    captionFr: "Haute performance",
    captionEn: "High performance",
    nights: 329,
    gross: 98700,
    cost: 55143,
    net: 43557,
    payback: 6.8,
    roi: 14.7,
  },
];

const costLabels = [
  { fr: "Commissions plateformes (15 %)", en: "Booking platforms (15%)" },
  { fr: "Gestion Stay (15 %)", en: "Stay management (15%)" },
  { fr: "Taxe sur revenus locatifs (10 %)", en: "Rental income tax (10%)" },
  { fr: "Ménage & linge", en: "Housekeeping & linen" },
  { fr: "Eau, électricité, Starlink", en: "Water, electricity, Starlink" },
  { fr: "Entretien & réparations", en: "Maintenance & repairs" },
  { fr: "Piscine & jardin", en: "Pool & garden" },
  { fr: "Consommables & accueil", en: "Consumables & welcome" },
  { fr: "Espaces communs (forfait annuel)", en: "Shared facilities (annual fee)" },
  { fr: "Administration & aléas", en: "Administration & contingencies" },
];

const costAmounts = {
  "70": [11520, 11520, 7680, 3200, 2100, 2300, 1600, 1250, 1600, 2000],
  "80": [13140, 13140, 8760, 3600, 2300, 2400, 1700, 1450, 1600, 1840],
  "90": [14805, 14805, 9870, 3900, 2500, 2500, 1800, 1650, 1600, 1713],
};

export default function Investment() {
  const { t, isEn } = useLang();
  const [active, setActive] = useState("80");
  const scenario = scenarios.find((s) => s.key === active);

  const money = (n) => n.toLocaleString(isEn ? "en-US" : "fr-FR");
  const oneDecimal = (n) => (isEn ? n.toFixed(1) : n.toFixed(1).replace(".", ","));
  const percent = (n) => `${oneDecimal(n)}${isEn ? "%" : " %"}`;

  return (
    <section id="investissement" className="scroll-mt-24 border-y border-border bg-card py-20 sm:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow={t("L'investissement", "The investment")}
          title={t(
            "Un actif qui travaille, pendant que vous êtes ailleurs.",
            "An asset that works while you are elsewhere."
          )}
          intro={t(
            "Un domaine déjà loué, une équipe de gestion en place et un modèle transparent. Choisissez votre taux d'occupation, le reste se lit ligne par ligne.",
            "An estate already being rented, a management team in place and a transparent model. Pick your occupancy rate; the rest reads line by line."
          )}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="rounded-[12px] border border-border bg-background p-8">
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              {t("Investissement total", "Total investment")}
            </p>
            <p className="num mt-3 text-[40px] leading-none">
              {isEn ? "USD 297,000" : "USD 297 000"}
            </p>
            <div className="mt-8 space-y-4">
              {investment.map((line) => (
                <div key={line.fr} className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
                  <span className="text-[13.5px] text-muted-foreground">{isEn ? line.en : line.fr}</span>
                  <span className="num text-[14px]">{money(line.amount)}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[12px] leading-[1.6] text-muted-foreground">
              {t(
                "Bail foncier jusqu'en août 2067. Frais de notaire et frais d'acquisition non inclus.",
                "Land lease through August 2067. Notary and acquisition fees not included."
              )}
            </p>
          </div>

          <div className="rounded-[12px] border border-border bg-background p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                {t("Scénario d'occupation", "Occupancy scenario")}
              </p>
              <div className="flex gap-1 rounded-full border border-border p-1">
                {scenarios.map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => setActive(s.key)}
                    aria-pressed={active === s.key}
                    className={`h-8 rounded-full px-4 text-[11px] uppercase tracking-[0.12em] transition-colors ${
                      active === s.key
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8">
              <div>
                <p className="num text-[clamp(1.8rem,3vw,2.5rem)] leading-none">{percent(scenario.roi)}</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {t("ROI annuel net", "Net annual ROI")}
                </p>
              </div>
              <div>
                <p className="num text-[clamp(1.8rem,3vw,2.5rem)] leading-none">
                  {money(scenario.net)} $
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {t("Profit net / an", "Net profit / year")}
                </p>
              </div>
              <div>
                <p className="num text-[clamp(1.8rem,3vw,2.5rem)] leading-none">
                  {money(scenario.gross)} $
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {t("Revenus bruts / an", "Gross revenue / year")}
                </p>
              </div>
              <div>
                <p className="num text-[clamp(1.8rem,3vw,2.5rem)] leading-none">
                  {oneDecimal(scenario.payback)} {t("ans", "years")}
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {t("Retour sur investissement", "Payback period")}
                </p>
              </div>
            </div>

            <p className="mt-8 border-t border-border pt-5 text-[12.5px] leading-[1.65] text-muted-foreground">
              {t(
                `${scenario.captionFr} · ${scenario.nights} nuits louées à 300 $ en moyenne · charges annuelles de ${money(scenario.cost)} $ (plateformes, gestion, taxe, entretien et espaces communs).`,
                `${scenario.captionEn} · ${scenario.nights} nights rented at an average of $300 · annual costs of $${money(scenario.cost)} (platforms, management, tax, maintenance and shared facilities).`
              )}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-[12px] border border-border bg-background p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              {t("Détail des charges annuelles", "Annual cost breakdown")}
            </p>
            <p className="text-[12px] text-muted-foreground">
              {t(
                `Scénario ${scenario.label} d'occupation`,
                `${scenario.label} occupancy scenario`
              )}
            </p>
          </div>
          <div className="mt-6 grid gap-x-12 gap-y-0 sm:grid-cols-2">
            {costLabels.map((line, index) => (
              <div key={line.fr} className="flex items-baseline justify-between gap-4 border-b border-border py-3">
                <span className="text-[13px] text-muted-foreground">{isEn ? line.en : line.fr}</span>
                <span className="num text-[13.5px]">{money(costAmounts[active][index])} $</span>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-4 py-4 sm:col-span-2">
              <span className="text-[11px] uppercase tracking-[0.18em]">
                {t("Total des charges", "Total costs")}
              </span>
              <span className="num text-[18px]">{money(scenario.cost)} $</span>
            </div>
          </div>
        </div>

        <p className="mt-5 max-w-4xl text-[11.5px] leading-[1.7] text-muted-foreground">
          {t(
            "Modèle illustratif fondé sur les hypothèses du projet : 300 $ de tarif moyen par nuit, 15 % de commissions plateformes, 15 % de commission de gestion, 10 % de taxe sur les revenus locatifs et les charges d'exploitation indiquées. Les performances réelles varient selon la saison, l'occupation et la fiscalité applicable. Aucun rendement n'est garanti.",
            "Illustrative model based on the project's assumptions: $300 average nightly rate, 15% booking platform fees, 15% management commission, 10% rental income tax and the operating costs shown. Actual performance varies with season, occupancy and applicable tax. No return is guaranteed."
          )}
        </p>
      </div>
    </section>
  );
}