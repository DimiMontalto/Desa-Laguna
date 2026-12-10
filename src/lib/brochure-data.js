import { CAMPAIGN_KEYS } from "./campaign.js";

export { CAMPAIGN_KEYS as BROCHURE_ATTRIBUTION_KEYS };

export const BROCHURE_INTERESTS = {
  rental: { fr: "Investissement locatif", en: "Rental investment" },
  personal: { fr: "Villa de vacances privée", en: "Private holiday villa" },
  both: { fr: "Investissement et usage personnel", en: "Investment and personal use" },
};

export function isBrochurePhone(value) {
  const phone = value.trim();
  return phone === "" || (
    /^[+\d ()\u00A0.-]{6,40}$/.test(phone) && /^\d{6,15}$/.test(phone.replace(/\D/g, ""))
  );
}

export function readBrochureAttribution(search) {
  const params = new URLSearchParams(search);
  const attribution = {};
  for (const key of CAMPAIGN_KEYS) {
    const value = params.get(key)?.trim();
    if (value) attribution[key] = value.slice(0, 120);
  }
  return attribution;
}
