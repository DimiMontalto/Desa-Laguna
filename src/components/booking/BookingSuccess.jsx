import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export default function BookingSuccess({ reference, mode, values }) {
  const { t, isEn } = useLang();

  const formatDate = (value) => {
    if (!value) return "";
    const date = new Date(`${value}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString(isEn ? "en-GB" : "fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  const slotLabels = {
    matin: t("Matin (9 h – 12 h)", "Morning (9 am – 12 pm)"),
    "apres-midi": t("Après-midi (14 h – 17 h)", "Afternoon (2 pm – 5 pm)"),
    "coucher-de-soleil": t("Coucher de soleil (17 h – 19 h)", "Sunset (5 pm – 7 pm)"),
  };

  return (
    <div className="rounded-[12px] border border-border bg-card p-8 sm:p-12">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Check className="h-5 w-5" strokeWidth={1.6} />
      </span>
      <h1 className="h2 mt-6">{t("Demande enregistrée.", "Request received.")}</h1>
      <p className="mt-4 max-w-lg text-[15px] leading-[1.7] text-muted-foreground">
        {t(
          `Merci ${values.full_name.split(" ")[0]}. Votre demande de ${mode === "sejour" ? "séjour" : "visite privée"} est bien arrivée. Nous revenons vers vous sous 24 h à l'adresse ${values.email}.`,
          `Thank you ${values.full_name.split(" ")[0]}. Your ${mode === "sejour" ? "stay" : "private viewing"} request has arrived. We will get back to you within 24 hours at ${values.email}.`
        )}
      </p>

      <div className="mt-8 inline-flex flex-col rounded-[8px] border border-border bg-background px-6 py-4">
        <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          {t("Référence", "Reference")}
        </span>
        <span className="num mt-1 text-[22px] tracking-[0.06em]">{reference}</span>
      </div>

      <dl className="mt-8 grid gap-4 border-t border-border pt-6 text-[13.5px] sm:grid-cols-2">
        {mode === "sejour" ? (
          <>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {t("Arrivée", "Arrival")}
              </dt>
              <dd className="mt-1">{formatDate(values.check_in)}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {t("Départ", "Departure")}
              </dt>
              <dd className="mt-1">{formatDate(values.check_out)}</dd>
            </div>
          </>
        ) : (
          <>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {t("Date souhaitée", "Preferred date")}
              </dt>
              <dd className="mt-1">{formatDate(values.visit_date)}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {t("Créneau", "Time slot")}
              </dt>
              <dd className="mt-1">{slotLabels[values.visit_slot] || values.visit_slot}</dd>
            </div>
          </>
        )}
        <div>
          <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {t("Voyageurs", "Guests")}
          </dt>
          <dd className="mt-1">{values.guests}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {t("Téléphone", "Phone")}
          </dt>
          <dd className="mt-1">{values.phone}</dd>
        </div>
      </dl>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a
          href={CONTACT.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-[46px] items-center justify-center rounded-[3px] bg-primary px-6 text-[11px] font-medium uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-foreground"
        >
          {t("Nous écrire sur WhatsApp", "Message us on WhatsApp")}
        </a>
        <Link
          to="/"
          className="inline-flex h-[46px] items-center justify-center rounded-[3px] border border-border px-6 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors hover:border-foreground"
        >
          {t("Retour au domaine", "Back to the estate")}
        </Link>
      </div>
    </div>
  );
}