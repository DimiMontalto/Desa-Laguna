import { env } from "./migration-preview.server";

export function isBookingAdmin() { return false; }

export async function saveBooking(details) {
  const id = crypto.randomUUID();
  const reference = `DL-${id.replaceAll("-", "").slice(0, 12).toUpperCase()}`;
  await env.DB.prepare(
    "INSERT INTO bookings (id, reference, created_date, status, details) VALUES (?, ?, ?, 'nouveau', ?)"
  ).bind(id, reference, new Date().toISOString(), JSON.stringify(details)).run();
  return { reference };
}

export async function listBookings() {
  if (!isBookingAdmin()) throw new Error("Accès administrateur requis.");
  const { results } = await env.DB.prepare(
    "SELECT id, reference, status, created_date, details FROM bookings ORDER BY created_date DESC LIMIT 200"
  ).all();
  return results.map(({ details, ...booking }) => ({ ...JSON.parse(details), ...booking }));
}

export async function updateBooking({ id, status }) {
  if (!isBookingAdmin()) throw new Error("Accès administrateur requis.");
  const result = await env.DB.prepare("UPDATE bookings SET status = ? WHERE id = ?").bind(status, id).run();
  if (!result.meta.changes) throw new Error("Réservation introuvable.");
}
