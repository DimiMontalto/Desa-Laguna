import { CAMPAIGN_KEYS } from "./campaign.js";

const CONSENT_KEY = "desa-laguna-analytics-consent-v1";
const WHATSAPP_HOSTS = new Set(["wa.me", "api.whatsapp.com", "web.whatsapp.com"]);
const GA_AD_CONSENT = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

let activeGa4 = null;
let activeMeta = null;
let ga4Page = null;
let metaPage = null;

export function readAnalyticsConsent() {
  try {
    const consent = JSON.parse(window.localStorage.getItem(CONSENT_KEY));
    if (typeof consent?.analytics === "boolean" && typeof consent?.marketing === "boolean") {
      return consent;
    }
  } catch {
    // Browser storage may be unavailable.
  }
  return null;
}

export function writeAnalyticsConsent(consent) {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
  } catch {
    // Apply the choice for this visit even if storage is unavailable.
  }
}

function appendScript(id, src) {
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function configureGa4(id, enabled) {
  if (!id) return;

  window["ga-disable-" + id] = !enabled;
  if (enabled && !document.getElementById("desa-laguna-ga4")) {
    window.dataLayer ??= [];
    window.gtag ??= function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag("consent", "default", { ...GA_AD_CONSENT, analytics_storage: "granted" });
    window.gtag("js", new Date());
    window.gtag("config", id, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    appendScript("desa-laguna-ga4", "https://www.googletagmanager.com/gtag/js?id=" + id);
  } else {
    window.gtag?.("consent", "update", {
      ...GA_AD_CONSENT,
      analytics_storage: enabled ? "granted" : "denied",
    });
  }

  activeGa4 = enabled ? id : null;
  if (!enabled) ga4Page = null;
}

function configureMeta(id, enabled) {
  if (!id) return;

  if (enabled && !document.getElementById("desa-laguna-meta-pixel")) {
    if (!window.fbq) {
      const fbq = function () {
        if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
        else fbq.queue.push(arguments);
      };
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = "2.0";
      fbq.queue = [];
      window.fbq = fbq;
      window._fbq ??= fbq;
    }
    window.fbq("consent", "grant");
    window.fbq("set", "autoConfig", false, id);
    window.fbq("init", id);
    appendScript("desa-laguna-meta-pixel", "https://connect.facebook.net/en_US/fbevents.js");
  } else {
    window.fbq?.("consent", enabled ? "grant" : "revoke");
  }

  activeMeta = enabled ? id : null;
  if (!enabled) metaPage = null;
}

export function applyAnalyticsConsent(settings, consent) {
  configureGa4(settings.ga4, Boolean(consent?.analytics));
  configureMeta(settings.meta, Boolean(consent?.marketing));
}

function pageDetails() {
  const { origin, pathname, search } = window.location;
  const pageUrl = new URL(pathname, origin);
  const params = new URLSearchParams(search);
  for (const key of CAMPAIGN_KEYS) {
    const value = params.get(key);
    if (value && /^[\p{L}\p{N}_ .~+-]{1,100}$/u.test(value)) pageUrl.searchParams.set(key, value);
  }
  const referrer = document.referrer ? new URL(document.referrer) : null;

  return {
    page_location: pageUrl.href,
    page_path: pathname,
    page_referrer: referrer ? referrer.origin + referrer.pathname : "",
  };
}

export function trackPageView() {
  const details = pageDetails();
  if (activeGa4 && ga4Page !== details.page_path) {
    window.gtag("event", "page_view", { ...details, send_to: activeGa4 });
    ga4Page = details.page_path;
  }
  if (activeMeta && metaPage !== details.page_path) {
    window.fbq("trackSingle", activeMeta, "PageView");
    metaPage = details.page_path;
  }
}

export function trackWhatsAppClick(event) {
  const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
  if (link?.protocol !== "https:" || !WHATSAPP_HOSTS.has(link.hostname)) return;

  if (activeGa4) {
    window.gtag("event", "whatsapp_click", { ...pageDetails(), send_to: activeGa4 });
  }
  if (activeMeta) {
    window.fbq("trackSingleCustom", activeMeta, "WhatsAppClick");
  }
}

export function trackBrochureRequest() {
  if (activeGa4) {
    window.gtag("event", "generate_lead", { ...pageDetails(), send_to: activeGa4 });
  }
  if (activeMeta) {
    window.fbq("trackSingle", activeMeta, "Lead");
  }
}
