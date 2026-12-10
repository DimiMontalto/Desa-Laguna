import { createServerFn } from "@tanstack/react-start";

const catalog = [
  ["presentation", "Commercial", "Présentation du projet", "Project presentation"],
  ["services", "Commercial", "Prestations et inclusions", "Services and inclusions"],
  ["photos", "Marketing", "Photos et vidéos", "Photos and videos"],
  ["permits", "Legal", "Permis de construction", "Building permits"],
  ["deed", "Legal", "Deed et leasehold", "Deed and leasehold"],
  ["zoning", "Legal", "Zonage et type de zone", "Zoning and land classification"],
  ["masterplan", "Technical", "Plan directeur", "Master plan"],
  ["architecture", "Technical", "Plans architecturaux", "Architectural plans"],
  ["pricing", "Commercial", "Prix et disponibilités", "Prices and availability"],
  ["financial", "Commercial", "Simulations financières", "Financial projections"],
  ["contracts", "Legal", "Contrats et documents juridiques", "Contracts and legal documents"],
  ["branding", "Marketing", "Logo et kit marketing", "Logo and marketing kit"],
];
const statuses = new Set(["missing", "preparing", "review", "available", "expired"]);

export const getPartnerDocuments = createServerFn({ method: "POST" }).handler(async () => {
  const { env } = await import("cloudflare:workers");
  const { getRequest } = await import("@tanstack/react-start/server");
  const headers = getRequest().headers;
  const email = headers.get("oai-authenticated-user-email")?.trim().toLowerCase();
  const allowed = String(env.DESA_LAGUNA_PARTNER_EMAILS || "").split(/[,\n;]/).map(x => x.trim().toLowerCase()).filter(Boolean);
  const admin = String(env.DESA_LAGUNA_ADMIN_EMAIL || "").trim().toLowerCase();
  if (!headers.get("oai-authenticated-user-id") || !email || !(allowed.includes(email) || (admin && email === admin))) {
    return { authorized: false, documents: [] };
  }
  let entries;
  try {
    entries = JSON.parse(String(env.DESA_LAGUNA_PARTNER_DOCUMENTS || "{}"));
    if (!entries || typeof entries !== "object" || Array.isArray(entries)) throw new Error("Invalid catalog");
  } catch { throw new Error("Document catalog configuration is invalid."); }
  const documents = catalog.map(([id, category, fr, en]) => {
    const item = entries[id] || {};
    const status = statuses.has(item.status) ? item.status : "missing";
    let url = null;
    try {
      const u = new URL(item.url);
      if (u.protocol === "https:" && !u.username && !u.password) url = u.href;
    } catch { /* missing or invalid link */ }
    return {
      id, category, fr, en,
      status: status === "available" && !url ? "missing" : status,
      url: status === "available" ? url : null,
      updated: typeof item.updated === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item.updated) ? item.updated : null,
    };
  });
  return { authorized: true, documents };
});
