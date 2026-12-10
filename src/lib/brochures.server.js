import { env } from "./migration-preview.server";
import { isBookingAdmin } from "./bookings.server";

const PAGE_SIZE = 50;

function configuredBrochureUrl() {
  try {
    const url = new URL(env.DESA_LAGUNA_BROCHURE_URL);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch {
    return null;
  }
  return null;
}

export async function saveBrochureLead({ id, full_name, email, phone, interest, locale, attribution }) {
  await env.DB.prepare(
    `INSERT INTO brochure_leads (id, full_name, email, phone, interest, locale, attribution, created_date)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT (id) DO NOTHING`
  ).bind(id, full_name, email, phone, interest, locale, JSON.stringify(attribution), new Date().toISOString()).run();

  return { brochureUrl: configuredBrochureUrl() };
}

export async function listBrochureLeads(cursor) {
  if (!isBookingAdmin()) throw new Error("Accès administrateur requis.");

  const query = `SELECT id, full_name, email, phone, interest, locale, attribution, created_date, status
    FROM brochure_leads`;
  const order = "ORDER BY created_date DESC, id DESC LIMIT ?";
  const statement = cursor
    ? env.DB.prepare(`${query} WHERE (created_date, id) < (?, ?) ${order}`)
      .bind(cursor.created_date, cursor.id, PAGE_SIZE + 1)
    : env.DB.prepare(`${query} ${order}`).bind(PAGE_SIZE + 1);
  const { results } = await statement.all();
  const items = results.slice(0, PAGE_SIZE).map((lead) => ({ ...lead, attribution: JSON.parse(lead.attribution) }));
  const last = items.at(-1);

  return {
    items,
    nextCursor: results.length > PAGE_SIZE ? { id: last.id, created_date: last.created_date } : null,
  };
}

export async function updateBrochureLead({ id, status }) {
  if (!isBookingAdmin()) throw new Error("Accès administrateur requis.");
  const result = await env.DB.prepare("UPDATE brochure_leads SET status = ? WHERE id = ?").bind(status, id).run();
  if (!result.meta.changes) throw new Error("Demande introuvable.");
}
