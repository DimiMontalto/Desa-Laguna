import SectionHead from "@/components/site/SectionHead";
import { useLang } from "@/lib/i18n";
import { RENTAL_MANAGEMENT_TERMS } from "@/lib/villas";

export default function Partners() {
  const { t } = useLang();

  const partners = [
    {
      label: t("01 — Intérieurs", "01 — Interiors"),
      name: "Mary Kay Interior",
      price: t("À partir de USD 20 000", "From USD 20,000"),
      text: t(
        "Un package turnkey pensé pour l'île : moodboards, mobilier, lumières et objets, suivi de production et contrôle qualité. Un intérieur chaleureux, pensé aussi pour la location.",
        "A turnkey package designed for the island: moodboards, furniture, lighting and objects, production follow-up and quality control. A warm interior, designed for renting too."
      ),
      points: [
        t("Moodboards, couleurs & matériaux", "Moodboards, colours & materials"),
        t("Mobilier, éclairage & décoration", "Furniture, lighting & decoration"),
        t("Production et contrôle qualité", "Production and quality control"),
      ],
    },
    {
      label: t("Gestion locative", "Rental management"),
      name: "Stay",
      price: t("Commission indicative de 15 %", "Indicative 15% commission"),
      text: t(
        "Positionnement, tarification dynamique, accueil des voyageurs, ménage et reporting. Vos revenus suivis, votre villa entretenue, sans effort quotidien.",
        "Positioning, dynamic pricing, guest welcome, housekeeping and reporting. Your income tracked, your villa maintained, without daily effort."
      ),
      points: [
        t("Tarification & distribution", "Pricing & distribution"),
        t("Accueil et expérience voyageur", "Welcome and guest experience"),
        t("Ménage, entretien et reporting", "Housekeeping, upkeep and reporting"),
      ],
    },
  ];

  return (
    <section id="partenaires" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <SectionHead
          title={t("Mobilier et gestion locative", "Furnishing and rental management")}
          intro={t(RENTAL_MANAGEMENT_TERMS.fr, RENTAL_MANAGEMENT_TERMS.en)}
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {partners.map((partner) => (
            <article key={partner.name} className="flex flex-col rounded-[12px] border border-border bg-card p-8 sm:p-10">
              <p className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">{partner.label}</p>
              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="h3">{partner.name}</h3>
                <p className="text-[11px] uppercase tracking-[0.16em] text-primary">{partner.price}</p>
              </div>
              <p className="mt-5 text-[14.5px] leading-[1.7] text-muted-foreground">{partner.text}</p>
              <ul className="mt-6 space-y-2 border-t border-border pt-5">
                {partner.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[13px] text-muted-foreground">
                    <span className="mt-[8px] h-[1px] w-4 shrink-0 bg-primary" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-6 text-[11.5px] leading-[1.7] text-muted-foreground">
          {t(
            "Le mobilier est proposé en supplément. Les prestations et frais de gestion locative sont précisés dans le contrat de gestion.",
            "Furnishing is available at an additional cost. Rental services and fees are set out in the management agreement."
          )}
        </p>
      </div>
    </section>
  );
}
