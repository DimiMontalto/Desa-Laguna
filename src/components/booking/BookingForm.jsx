import { Field, inputClass } from "@/components/booking/Field";
import { useLang } from "@/lib/i18n";

const VILLAS = ["7", "8", "9", "10", "11"];

export default function BookingForm({ values, setField, errors, submitting, onSubmit, today }) {
  const { t } = useLang();

  return (
    <form onSubmit={onSubmit} className="rounded-[12px] border border-border bg-card p-6 sm:p-8">
      <p className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
        {t("Visite privée · sans engagement", "Private viewing · no commitment")}
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field
          label={t("Nom complet", "Full name")}
          htmlFor="full_name"
          error={errors.full_name}
          className="sm:col-span-2"
        >
          <input
            id="full_name"
            name="full_name"
            value={values.full_name}
            onChange={(e) => setField("full_name", e.target.value)}
            placeholder={t("Votre nom", "Your name")}
            className={inputClass}
            autoComplete="name"
          />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
            placeholder={t("vous@exemple.com", "you@example.com")}
            className={inputClass}
            autoComplete="email"
          />
        </Field>

        <Field label={t("Téléphone / WhatsApp", "Phone / WhatsApp")} htmlFor="phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            value={values.phone}
            onChange={(e) => setField("phone", e.target.value)}
            placeholder="+62 888 000 000"
            className={inputClass}
            autoComplete="tel"
          />
        </Field>

        <Field label={t("Pays de résidence", "Country of residence")} htmlFor="country">
          <input
            id="country"
            name="country"
            value={values.country}
            onChange={(e) => setField("country", e.target.value)}
            placeholder={t("France", "Australia")}
            className={inputClass}
            autoComplete="country-name"
          />
        </Field>

        <Field label={t("Personnes", "Guests")} htmlFor="guests">
          <select
            id="guests"
            name="guests"
            value={values.guests}
            onChange={(e) => setField("guests", e.target.value)}
            className={inputClass}
          >
            {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n > 1 ? t("personnes", "guests") : t("personne", "guest")}
              </option>
            ))}
          </select>
        </Field>

        <Field label={t("Villa souhaitée", "Preferred villa")} htmlFor="villa">
          <select
            id="villa"
            name="villa"
            value={values.villa}
            onChange={(e) => setField("villa", e.target.value)}
            className={inputClass}
          >
            <option value="toutes">{t("Toutes les villas (7–11)", "Any villa (7–11)")}</option>
            {VILLAS.map((n) => (
              <option key={n} value={`Villa ${n}`}>
                {t(`Villa ${n}`, `Villa ${n}`)}
              </option>
            ))}
          </select>
        </Field>

        <Field label={t("Date souhaitée", "Preferred date")} htmlFor="visit_date" error={errors.visit_date}>
          <input
            id="visit_date"
            name="visit_date"
            type="date"
            min={today}
            value={values.visit_date}
            onChange={(e) => setField("visit_date", e.target.value)}
            className={inputClass}
          />
        </Field>

        <Field label={t("Créneau", "Time slot")} htmlFor="visit_slot">
          <select
            id="visit_slot"
            name="visit_slot"
            value={values.visit_slot}
            onChange={(e) => setField("visit_slot", e.target.value)}
            className={inputClass}
          >
            <option value="matin">{t("Matin (9 h – 12 h)", "Morning (9 am – 12 pm)")}</option>
            <option value="apres-midi">{t("Après-midi (14 h – 17 h)", "Afternoon (2 pm – 5 pm)")}</option>
            <option value="coucher-de-soleil">
              {t("Coucher de soleil (17 h – 19 h)", "Sunset (5 pm – 7 pm)")}
            </option>
          </select>
        </Field>

        <Field
          label={t("Message (optionnel)", "Message (optional)")}
          htmlFor="message"
          className="sm:col-span-2"
        >
          <textarea
            id="message"
            name="message"
            rows={4}
            value={values.message}
            onChange={(e) => setField("message", e.target.value)}
            placeholder={t(
              "Dates flexibles, questions sur le leasehold, plan de paiement, projet locatif…",
              "Flexible dates, questions about the leasehold, payment plan, rental plans…"
            )}
            className="w-full rounded-[3px] border border-input bg-background px-3 py-2.5 text-[14px] text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
          />
        </Field>
      </div>

      {errors.form && (
        <p className="mt-5 rounded-[3px] border border-destructive/40 bg-destructive/5 px-3 py-2 text-[12.5px] text-destructive">
          {errors.form}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-7 inline-flex h-[46px] w-full items-center justify-center rounded-[3px] bg-primary px-6 text-[11px] font-medium uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-foreground disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting
          ? t("Envoi en cours…", "Sending…")
          : t("Demander ma visite privée", "Request my private viewing")}
      </button>

      <p className="mt-4 text-[11.5px] leading-[1.6] text-muted-foreground">
        {t(
          "Nous confirmons le créneau par WhatsApp sous 24 h. Aucun paiement à cette étape.",
          "We confirm the slot on WhatsApp within 24 hours. No payment at this stage."
        )}
      </p>
    </form>
  );
}