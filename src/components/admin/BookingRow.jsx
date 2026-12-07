const statusStyles = {
  nouveau: "border-primary text-primary",
  confirme: "border-emerald-700 text-emerald-800",
  annule: "border-border text-muted-foreground",
};

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value.length <= 10 ? `${value}T00:00:00Z` : value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function BookingRow({ booking, onStatus, updating }) {
  const isSejour = booking.type === "sejour";

  return (
    <article className="rounded-[10px] border border-border bg-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-border px-2.5 py-0.5 text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              {isSejour ? "Séjour" : "Visite"}
            </span>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[9px] uppercase tracking-[0.16em] ${statusStyles[booking.status] || statusStyles.nouveau}`}
            >
              {booking.status}
            </span>
            <span className="num text-[10px] tracking-[0.14em] text-muted-foreground">{booking.reference}</span>
          </div>
          <p className="mt-3 text-[15px] font-medium">{booking.full_name}</p>
          <p className="mt-1 text-[12.5px] text-muted-foreground">
            <a href={`mailto:${booking.email}`} className="hover:text-primary">
              {booking.email}
            </a>
            {booking.phone ? ` · ${booking.phone}` : ""}
            {booking.country ? ` · ${booking.country}` : ""}
          </p>
        </div>
        <p className="text-[11px] text-muted-foreground">{formatDate(booking.created_date)}</p>
      </div>

      <dl className="mt-4 grid gap-x-6 gap-y-2 border-t border-border pt-4 text-[12.5px] sm:grid-cols-3">
        {isSejour ? (
          <>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Arrivée</dt>
              <dd className="mt-0.5">{formatDate(booking.check_in)}</dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Départ</dt>
              <dd className="mt-0.5">{formatDate(booking.check_out)}</dd>
            </div>
          </>
        ) : (
          <>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Date</dt>
              <dd className="mt-0.5">{formatDate(booking.visit_date)}</dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Créneau</dt>
              <dd className="mt-0.5">{booking.visit_slot || "—"}</dd>
            </div>
          </>
        )}
        <div>
          <dt className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Voyageurs</dt>
          <dd className="mt-0.5">{booking.guests || 1}</dd>
        </div>
        <div className="sm:col-span-3">
          <dt className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Villa</dt>
          <dd className="mt-0.5">{booking.villa || "—"}</dd>
        </div>
      </dl>

      {booking.message && (
        <p className="mt-3 rounded-[6px] bg-muted px-3 py-2 text-[12.5px] leading-[1.6] text-muted-foreground">
          {booking.message}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
        <button
          type="button"
          disabled={updating || booking.status === "confirme"}
          onClick={() => onStatus(booking.id, "confirme")}
          className="h-8 rounded-[3px] border border-border px-3 text-[10px] uppercase tracking-[0.14em] transition-colors hover:border-emerald-700 hover:text-emerald-800 disabled:opacity-40"
        >
          Confirmer
        </button>
        <button
          type="button"
          disabled={updating || booking.status === "annule"}
          onClick={() => onStatus(booking.id, "annule")}
          className="h-8 rounded-[3px] border border-border px-3 text-[10px] uppercase tracking-[0.14em] transition-colors hover:border-destructive hover:text-destructive disabled:opacity-40"
        >
          Annuler
        </button>
        <button
          type="button"
          disabled={updating || booking.status === "nouveau"}
          onClick={() => onStatus(booking.id, "nouveau")}
          className="h-8 rounded-[3px] border border-border px-3 text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground disabled:opacity-40"
        >
          Remettre à nouveau
        </button>
        {booking.phone && (
          <a
            href={`https://wa.me/${String(booking.phone).replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noreferrer"
            className="ml-auto inline-flex h-8 items-center rounded-[3px] bg-primary px-3 text-[10px] uppercase tracking-[0.14em] text-primary-foreground"
          >
            WhatsApp
          </a>
        )}
      </div>
    </article>
  );
}