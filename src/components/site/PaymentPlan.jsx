import SectionHead from "@/components/site/SectionHead";
import { useLang } from "@/lib/i18n";

export default function PaymentPlan() {
  const { t } = useLang();

  const payments = [
    { step: "1", label: t("Accord de réservation · acompte", "Reservation agreement · deposit"), percent: "10 %", timing: t("Jour 1", "Day 1") },
    { step: "2", label: t("Acte notarié (vente)", "Notarial deed (sale)"), percent: "15 %", timing: t("Sous 30 jours", "Within 30 days") },
    { step: "3", label: t("Fondations", "Foundations"), percent: "20 %", timing: t("Mois 2", "Month 2") },
    { step: "4", label: t("Élévation des murs", "Walls"), percent: "20 %", timing: t("Mois 6", "Month 6") },
    { step: "5", label: t("Toiture & piscine", "Roof & pool"), percent: "20 %", timing: t("Mois 11", "Month 11") },
    { step: "6", label: t("Finitions & intérieurs", "Finishes & interiors"), percent: "10 %", timing: t("Mois 15", "Month 15") },
    { step: "7", label: t("Remise des clés", "Handover"), percent: "5 %", timing: t("Mois 18", "Month 18") },
  ];

  const timeline = [
    { phase: "01", label: t("Préparation du site", "Site preparation"), months: t("Mois 1–2", "Months 1–2") },
    { phase: "02", label: t("Fondations", "Foundations"), months: t("Mois 3", "Month 3") },
    { phase: "03", label: t("Structure & murs", "Structure & walls"), months: t("Mois 4–7", "Months 4–7") },
    { phase: "04", label: t("Toiture & piscine", "Roof & pool"), months: t("Mois 8–11", "Months 8–11") },
    { phase: "05", label: t("Finitions & intérieurs", "Finishes & interiors"), months: t("Mois 12–16", "Months 12–16") },
    { phase: "06", label: t("Inspection & remise", "Inspection & handover"), months: t("Mois 18", "Month 18") },
  ];

  return (
    <section id="achat" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <SectionHead
              eyebrow={t("Votre parcours", "Your journey")}
              title={t("De la signature à la remise des clés.", "From signature to handover.")}
              intro={t(
                "Un calendrier lisible, des paiements adossés à l'avancement réel du chantier. Sept étapes, dix-huit mois.",
                "A clear schedule, with payments tied to the real progress of the build. Seven steps, eighteen months."
              )}
            />

            <ol className="mt-10 border-t border-border">
              {payments.map((payment) => (
                <li key={payment.step} className="flex items-center gap-5 border-b border-border py-4">
                  <span className="num w-6 text-[12px] text-muted-foreground">{payment.step}</span>
                  <span className="flex-1 text-[14.5px]">{payment.label}</span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {payment.timing}
                  </span>
                  <span className="num w-12 text-right text-[15px]">{payment.percent}</span>
                </li>
              ))}
            </ol>

            <p className="mt-5 flex items-start gap-2.5 text-[13px] leading-[1.6] text-foreground">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              {t(
                "Un premier acompte de 10 % suffit à réserver votre villa : la parcelle est bloquée à votre nom dès sa réception.",
                "A first 10% deposit is all it takes to reserve your villa: the plot is held in your name as soon as it is received."
              )}
            </p>
          </div>

          <div className="rounded-[12px] bg-foreground p-8 text-background sm:p-10">
            <p className="text-[10px] uppercase tracking-[0.24em] text-primary-foreground">
              {t("Chantier — 18 mois", "Build — 18 months")}
            </p>
            <p className="mt-4 font-heading text-[26px] leading-[1.15]">
              {t(
                "Un calendrier tenu par la même équipe depuis la phase 1.",
                "A schedule kept by the same team since phase 1."
              )}
            </p>

            <div className="mt-8 space-y-5">
              {timeline.map((item) => (
                <div key={item.phase} className="flex items-baseline gap-4 border-t border-background/15 pt-4">
                  <span className="num text-[11px] text-primary-foreground">{item.phase}</span>
                  <span className="flex-1 text-[14px] text-background">{item.label}</span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-background/60">
                    {item.months}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-background/15 pt-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-primary-foreground">
                {t("Inclus", "Included")}
              </p>
              <p className="mt-2 text-[14px] leading-[1.65] text-background/80">
                {t(
                  "8 jours de séjour offerts dans une villa du domaine pendant la construction, à prendre en une ou deux fois, selon disponibilité.",
                  "8 days offered in an estate villa during construction, taken in one or two stays, subject to availability."
                )}
              </p>
            </div>
          </div>
        </div>

        <p className="mt-8 text-[11.5px] leading-[1.7] text-muted-foreground">
          {t(
            "Échéancier indicatif. Les délais peuvent varier selon la logistique insulaire, les autorisations, la disponibilité des matériaux ou un cas de force majeure.",
            "Indicative schedule. Timelines may vary with island logistics, permits, material availability or force majeure."
          )}
        </p>
      </div>
    </section>
  );
}