import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Field, inputClass } from "@/components/booking/Field";
import { trackBrochureRequest } from "@/lib/analytics";
import { BROCHURE_INTERESTS, isBrochurePhone, readBrochureAttribution } from "@/lib/brochure-data";
import { createBrochureLead } from "@/lib/brochure-fns";
import { useLang } from "@/lib/i18n";
import { CONTACT } from "@/lib/images";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/brochure")({
  head: ({ match }) => pageHead("/brochure", match.search.lang),
  component: BrochurePage,
});

function BrochurePage() {
  const { lang, t } = useLang();
  const createLead = useServerFn(createBrochureLead);
  const pending = useRef(false);
  const requestId = useRef(null);
  const confirmation = useRef(null);
  const [ready, setReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (receipt) confirmation.current?.focus();
  }, [receipt]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("full_name")).trim();
    const phone = String(fields.get("phone")).trim();
    if (name.length < 2) {
      form.elements.full_name.setCustomValidity(t("Indiquez votre nom complet.", "Please enter your full name."));
      form.elements.full_name.reportValidity();
      return;
    }
    if (!isBrochurePhone(phone)) {
      form.elements.phone.setCustomValidity(t("Indiquez un numéro WhatsApp valide.", "Please enter a valid WhatsApp number."));
      form.elements.phone.reportValidity();
      return;
    }

    pending.current = true;
    setSubmitting(true);
    setError(false);
    try {
      requestId.current ??= crypto.randomUUID();
      const result = await createLead({
        data: {
          id: requestId.current,
          full_name: name,
          email: String(fields.get("email")).trim(),
          phone,
          interest: fields.get("interest"),
          locale: lang,
          attribution: readBrochureAttribution(window.location.search),
        },
      });
      setReceipt(result);
    } catch {
      setError(true);
      return;
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
    trackBrochureRequest();
  }

  const whatsappUrl = CONTACT.investorDossierUrl(t(
    "Bonjour, je souhaite recevoir le dossier investisseur de Desa Laguna.",
    "Hello, I would like the Desa Laguna investment brochure."
  ));

  return (
    <section className="py-14 sm:py-20">
      <div className="container-x">
        <div className="mx-auto max-w-xl">
          <h1 className="h2">{t("Recevoir le dossier investisseur", "Request the investment brochure")}</h1>

          {receipt ? (
            <div ref={confirmation} tabIndex={-1} className="mt-8 rounded-xl border border-border bg-card p-6 sm:p-8">
              <h2 className="h3">{t("Demande reçue", "Request received")}</h2>
              {receipt.brochureUrl ? (
                <a
                  href={receipt.brochureUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center rounded-sm bg-primary px-5 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-primary-foreground transition-colors hover:bg-foreground"
                >
                  {t("Ouvrir le dossier investisseur", "Open the investment brochure")}
                </a>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {t(
                    "L’équipe Desa Laguna utilisera votre adresse email pour vous répondre.",
                    "The Desa Laguna team will reply using the email address you provided."
                  )}
                </p>
              )}
            </div>
          ) : (
            <form
              method="post"
              onInput={() => { requestId.current = null; }}
              onSubmit={handleSubmit}
              aria-busy={submitting}
              className="mt-8 rounded-xl border border-border bg-card p-6 sm:p-8"
            >
              <p className="mb-4 text-sm">{t("Les envois sont désactivés dans cet aperçu.", "Submissions are disabled in this preview.")}</p>
              <fieldset disabled={true} className="grid gap-5">
                <Field label={t("Nom complet", "Full name")} htmlFor="brochure-name">
                  <input
                    id="brochure-name"
                    name="full_name"
                    autoComplete="name"
                    className={inputClass}
                    required
                    minLength={2}
                    maxLength={120}
                    onInput={(event) => event.currentTarget.setCustomValidity("")}
                  />
                </Field>
                <Field label="Email" htmlFor="brochure-email">
                  <input
                    id="brochure-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={inputClass}
                    required
                    maxLength={160}
                  />
                </Field>
                <Field label={t("WhatsApp (facultatif)", "WhatsApp (optional)")} htmlFor="brochure-phone">
                  <input
                    id="brochure-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className={inputClass}
                    maxLength={40}
                    onInput={(event) => event.currentTarget.setCustomValidity("")}
                  />
                </Field>
                <Field label={t("Votre projet", "I’m interested in")} htmlFor="brochure-interest">
                  <select id="brochure-interest" name="interest" className={inputClass} defaultValue="" required>
                    <option value="" disabled>{t("Choisir une option", "Choose an option")}</option>
                    {Object.entries(BROCHURE_INTERESTS).map(([value, labels]) => (
                      <option key={value} value={value}>{labels[lang]}</option>
                    ))}
                  </select>
                </Field>

                {error && (
                  <p role="alert" className="rounded-sm border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
                    {t(
                      "La demande n’a pas pu être envoyée. Réessayez ou contactez-nous sur WhatsApp.",
                      "We couldn’t send your request. Please try again or contact us on WhatsApp."
                    )}
                  </p>
                )}

                <button type="submit" className="inline-flex min-h-11 items-center justify-center rounded-sm bg-primary px-5 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-primary-foreground transition-colors hover:bg-foreground disabled:opacity-60">
                  {submitting ? t("Envoi en cours…", "Sending…") : t("Demander le dossier", "Request the brochure")}
                </button>
              </fieldset>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                {t("Vos coordonnées servent à répondre à cette demande.", "We use your contact details to respond to this request.")}{" "}
                <Link to="/privacy" className="underline underline-offset-4">
                  {t("Confidentialité", "Privacy policy")}
                </Link>
              </p>
            </form>
          )}

          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm text-primary underline underline-offset-4">
            {t("Demander le dossier sur WhatsApp", "Request the brochure on WhatsApp")}
          </a>
        </div>
      </div>
    </section>
  );
}
