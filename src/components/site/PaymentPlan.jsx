import SectionHead from "@/components/site/SectionHead";
import { useLang } from "@/lib/i18n";
import { BUILD_DURATION_MONTHS, PAYMENT_SCHEDULE } from "@/lib/paymentSchedule";
import { COMPLIMENTARY_STAY, PHASE3_BUILD_START } from "@/lib/villas";

export default function PaymentPlan() {
  const { t } = useLang();

  const month = (number) => t(`Mois ${number}`, `Month ${number}`);
  const payments = [
    { label: t("Accord de réservation · acompte", "Reservation agreement · deposit"), timing: t("Jour 1", "Day 1") },
    { label: t("Acte notarié (vente)", "Notarial deed (sale)"), timing: t("Sous 30 jours", "Within 30 days") },
    { label: t("Fondations", "Foundations"), timing: t("Selon le jalon contractuel", "Per the contractual milestone") },
    { label: t("Élévation des murs", "Walls"), timing: month(PAYMENT_SCHEDULE[3].month) },
    { label: t("Toiture & piscine", "Roof & pool"), timing: month(PAYMENT_SCHEDULE[4].month) },
    { label: t("Finitions & intérieurs", "Finishes & interiors"), timing: month(PAYMENT_SCHEDULE[5].month) },
    { label: t("Remise des clés", "Handover"), timing: month(BUILD_DURATION_MONTHS) },
  ];

  const timeline = [
    { phase: "01", label: t("Préparation du site", "Site preparation"), months: t("Mois 1–2", "Months 1–2") },
    { phase: "02", label: t("Fondations", "Foundations"), months: t("Mois 3", "Month 3") },
    { phase: "03", label: t("Structure & murs", "Structure & walls"), months: t("Mois 4–7", "Months 4–7") },
    { phase: "04", label: t("Toiture & piscine", "Roof & pool"), months: t("Mois 8–11", "Months 8–11") },
    { phase: "05", label: t("Finitions & intérieurs", "Finishes & interiors"), months: t("Mois 12–16", "Months 12–16") },
    { phase: "06", label: t("Inspection & remise", "Inspection & handover"), months: month(BUILD_DURATION_MONTHS) },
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
                "L’échéancier ci-dessous est indicatif. Les conditions de versement et de libération des fonds figurent dans les accords signés.",
                "This schedule is indicative. Payment and release conditions are set out in the signed agreements."
              )}
            />

            <ol className="mt-10 border-t border-border">
              {payments.map((payment, index) => (
                <li key={payment.label} className="grid grid-cols-[1.25rem_minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1 border-b border-border py-4 sm:grid-cols-[1.5rem_minmax(0,1fr)_minmax(0,0.75fr)_3rem] sm:gap-x-4">
                  <span className="num w-6 text-[12px] text-muted-foreground">{index + 1}</span>
                  <span className="min-w-0 break-words text-[14.5px]">{payment.label}</span>
                  <span className="col-start-2 row-start-2 min-w-0 break-words text-[10px] uppercase tracking-[0.1em] text-muted-foreground sm:col-start-3 sm:row-start-1 sm:text-right">
                    {payment.timing}
                  </span>
                  <span className="num col-start-3 row-start-1 text-right text-[15px] sm:col-start-4">{Math.round(PAYMENT_SCHEDULE[index].share * 100)} %</span>
                </li>
              ))}
            </ol>

            <p className="mt-5 flex items-start gap-2.5 text-[13px] leading-[1.6] text-foreground">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              {t(
                "L’acompte de réservation prévu est de 10 %. La disponibilité de la villa et les conditions de réservation sont à confirmer avant tout versement.",
                "The planned reservation deposit is 10%. Confirm villa availability and reservation terms before payment."
              )}
            </p>
          </div>

          <div className="min-w-0 rounded-[12px] bg-foreground p-5 text-background sm:p-10">
            <p className="text-[10px] uppercase tracking-[0.24em] text-primary-foreground">
              {t(`Chantier · environ ${BUILD_DURATION_MONTHS} mois`, `Construction · about ${BUILD_DURATION_MONTHS} months`)}
            </p>
            <p className="mt-4 font-heading text-[26px] leading-[1.15]">
              {t(
                `Démarrage prévu en ${PHASE3_BUILD_START.fr}, sous réserve des conditions du projet.`,
                `Target start in ${PHASE3_BUILD_START.en}, subject to project conditions.`
              )}
            </p>

            <div className="mt-8 space-y-5">
              {timeline.map((item) => (
                <div key={item.phase} className="flex items-baseline gap-2 border-t border-background/15 pt-4">
                  <span className="num text-[11px] text-primary-foreground">{item.phase}</span>
                  <span className="min-w-0 flex-1 break-words text-[14px] text-background">{item.label}</span>
                  <span className="max-w-[40%] shrink-0 text-right text-[10px] uppercase tracking-[0.1em] text-background/60">
                    {item.months}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-background/15 pt-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-primary-foreground">
                {t(`${COMPLIMENTARY_STAY.nights} nuits offertes`, `${COMPLIMENTARY_STAY.nights} complimentary nights`)}
              </p>
              <p className="mt-2 text-[14px] leading-[1.65] text-background/80">
                {t(COMPLIMENTARY_STAY.fr, COMPLIMENTARY_STAY.en)}
              </p>
            </div>
          </div>
        </div>

        <aside className="mt-10 grid gap-7 rounded-[12px] border border-border bg-card p-6 sm:p-8 lg:grid-cols-2 lg:gap-10 lg:p-10">
          <div>
            <p className="eyebrow">{t("Investissez où que vous soyez", "Invest from anywhere")}</p>
            <h3 className="h3 mt-3">
              {t("De la réservation à la remise des clés, à distance.", "From reservation to handover, remotely.")}
            </h3>
            <p className="mt-4 text-[14px] leading-[1.75] text-muted-foreground">
              {t(
                "Vous pouvez organiser votre acquisition en ligne, de la réservation aux formalités contractuelles et aux paiements, sous réserve des exigences légales et notariales applicables. Vous n’avez pas besoin de vous déplacer à Nusa Lembongan pendant la construction : votre venue est prévue pour la remise des clés.",
                "Your purchase can be arranged online, from reservation to contractual formalities and payments, subject to applicable legal and notarial requirements. There is no need to travel to Nusa Lembongan during construction: your in-person visit is planned for the key handover."
              )}
            </p>
          </div>
          <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="eyebrow">{t("L’avantage Desa Laguna", "The Desa Laguna advantage")}</p>
            <h3 className="h3 mt-3">
              {t("Votre villa, à portée de main.", "Your villa, at your fingertips.")}
            </h3>
            <p className="mt-4 text-[14px] leading-[1.75] text-muted-foreground">
              {t(
                "Grâce à notre application, vous pouvez suivre à distance l’avancement de la construction de votre villa et les différentes étapes du projet. Où que vous soyez dans le monde, vous restez informé, du début des travaux jusqu’à la remise des clés.",
                "With our application, you can follow your villa’s construction progress and project milestones remotely. Wherever you are in the world, stay informed from the start of construction right through to key handover."
              )}
            </p>
          </div>
        </aside>

        <p className="mt-8 text-[11.5px] leading-[1.7] text-muted-foreground">
          {t(
            "Le délai de construction court à compter du démarrage effectif des travaux. Il peut varier selon la logistique insulaire, les autorisations, la disponibilité des matériaux ou un cas de force majeure.",
            "The construction period runs from the actual start of works. It may vary with island logistics, permits, material availability or force majeure."
          )}
        </p>
      </div>
    </section>
  );
}
