import { useEffect, useState } from "react";
import { useLoaderData, useRouterState } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import {
  applyAnalyticsConsent,
  readAnalyticsConsent,
  trackPageView,
  trackWhatsAppClick,
  writeAnalyticsConsent,
} from "@/lib/analytics";

const choiceButton = "min-h-11 rounded-sm border border-primary px-4 text-sm font-medium text-primary";

export default function SiteAnalytics({ buttonClassName }) {
  const settings = useLoaderData({ from: "__root__" });
  return settings.ga4 || settings.meta
    ? <AnalyticsPreferences settings={settings} buttonClassName={buttonClassName} />
    : null;
}

function AnalyticsPreferences({ settings, buttonClassName }) {
  const { lang, t } = useLang();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [consent, setConsent] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = readAnalyticsConsent();
    setConsent(saved);
    setOpen(!saved);

    document.addEventListener("click", trackWhatsAppClick, true);
    return () => document.removeEventListener("click", trackWhatsAppClick, true);
  }, []);

  const { ga4, meta } = settings;
  useEffect(() => {
    return () => applyAnalyticsConsent({ ga4, meta }, null);
  }, [ga4, meta]);

  useEffect(() => {
    applyAnalyticsConsent({ ga4, meta }, consent);
  }, [ga4, meta, consent]);

  useEffect(trackPageView, [pathname, ga4, meta, consent]);

  function saveChoice(choice) {
    writeAnalyticsConsent(choice);
    setConsent(choice);
    setOpen(false);
  }

  function saveForm(event) {
    event.preventDefault();
    const preferences = new FormData(event.currentTarget);
    saveChoice({
      analytics: preferences.has("analytics"),
      marketing: preferences.has("marketing"),
    });
  }

  return (
    <>
      <button
        id="tracking-preferences"
        type="button"
        lang={lang}
        aria-expanded={open}
        aria-controls={open ? "tracking-preferences-panel" : undefined}
        onClick={() => setOpen((shown) => !shown)}
        className={`scroll-mt-12 ${buttonClassName}`}
      >
        {t("Préférences de suivi", "Tracking preferences")}
      </button>
      {open && (
        <section
          id="tracking-preferences-panel"
          role="dialog"
          lang={lang}
          aria-labelledby="tracking-preferences-heading"
          className="fixed inset-x-3 bottom-[72px] z-50 mx-auto max-h-[70vh] max-w-lg overflow-y-auto rounded border border-border bg-background p-5 text-left text-foreground shadow-xl sm:bottom-5 sm:inset-x-5"
        >
          <h2 id="tracking-preferences-heading" className="font-display text-2xl">
            {t("Préférences de suivi", "Tracking preferences")}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t(
              "Choisissez les services facultatifs que vous autorisez. Vous pouvez modifier votre choix à tout moment.",
              "Choose which optional services to allow. You can change your preferences at any time."
            )}
          </p>
          <form onSubmit={saveForm} className="mt-4 space-y-3">
            {ga4 && (
              <label className="flex items-center gap-3 text-sm">
                <input type="checkbox" name="analytics" defaultChecked={consent?.analytics} className="h-4 w-4 accent-primary" />
                {t("Mesure d’audience · Google Analytics", "Audience measurement · Google Analytics")}
              </label>
            )}
            {meta && (
              <label className="flex items-center gap-3 text-sm">
                <input type="checkbox" name="marketing" defaultChecked={consent?.marketing} className="h-4 w-4 accent-primary" />
                {t("Mesure publicitaire · Meta Pixel", "Ad measurement · Meta Pixel")}
              </label>
            )}
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                className={choiceButton}
                onClick={() => saveChoice({ analytics: false, marketing: false })}
              >
                {t("Tout refuser", "Decline all")}
              </button>
              <button type="submit" className={choiceButton}>
                {t("Enregistrer mes choix", "Save choices")}
              </button>
              <button
                type="button"
                className={choiceButton}
                onClick={() => saveChoice({ analytics: Boolean(ga4), marketing: Boolean(meta) })}
              >
                {t("Tout accepter", "Accept all")}
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}
