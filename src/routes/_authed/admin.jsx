import { useCallback, useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import BookingRow from "@/components/admin/BookingRow";

export const Route = createFileRoute("/_authed/admin")({
  head: () => ({ meta: [{ title: "Réservations — Desa Laguna" }] }),
  component: AdminPage,
});

const filters = [
  { key: "all", label: "Toutes" },
  { key: "nouveau", label: "Nouvelles" },
  { key: "confirme", label: "Confirmées" },
  { key: "annule", label: "Annulées" },
];

function AdminPage() {
  const { user, isLoadingAuth, logout } = useAuth();
  const isAdmin = user?.role === "admin";
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    const page = await base44.entities.Booking.list({ sort: "-created_date", limit: 200 });
    setItems(page.items ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin, load]);

  async function handleStatus(id, status) {
    setUpdatingId(id);
    await base44.entities.Booking.update(id, { status });
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    setUpdatingId(null);
  }

  const counts = useMemo(
    () => ({
      all: items.length,
      nouveau: items.filter((item) => item.status === "nouveau").length,
      confirme: items.filter((item) => item.status === "confirme").length,
      annule: items.filter((item) => item.status === "annule").length,
    }),
    [items]
  );

  const visible = filter === "all" ? items : items.filter((item) => item.status === filter);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container-x flex h-[68px] items-center justify-between gap-4">
          <Link to="/" className="flex items-baseline gap-3">
            <span className="font-heading text-[17px] uppercase tracking-[0.2em]">Desa Laguna</span>
            <span className="hidden text-[9px] uppercase tracking-[0.3em] text-muted-foreground sm:inline">
              Réservations
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
            {user && (
              <button
                type="button"
                onClick={() => logout()}
                className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground"
              >
                Déconnexion
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="container-x py-12">
        {isLoadingAuth ? (
          <div className="flex items-center gap-3 text-[13px] text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Chargement…
          </div>
        ) : !isAdmin ? (
          <div className="max-w-lg rounded-[10px] border border-border bg-card p-8">
            <p className="eyebrow">Accès restreint</p>
            <h1 className="h3 mt-3">Cet espace est réservé à l'équipe Desa Laguna.</h1>
            <p className="mt-4 text-[14px] leading-[1.7] text-muted-foreground">
              Votre compte est bien connecté, mais il n'a pas les droits d'administration. Demandez à
              un administrateur de vous donner l'accès.
            </p>
            <Link to="/" className="mt-6 inline-flex h-10 items-center rounded-[3px] border border-border px-5 text-[11px] uppercase tracking-[0.14em]">
              Retour au site
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Espace équipe</p>
                <h1 className="h2 mt-3">Demandes de réservation</h1>
                <p className="mt-3 text-[13.5px] text-muted-foreground">
                  Séjours et visites privées reçus depuis le site.
                </p>
              </div>
              <div className="flex gap-1 rounded-full border border-border p-1">
                {filters.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFilter(item.key)}
                    aria-pressed={filter === item.key}
                    className={`h-8 rounded-full px-3 text-[10px] uppercase tracking-[0.12em] transition-colors ${
                      filter === item.key ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label} ({counts[item.key]})
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="mt-10 flex items-center gap-3 text-[13px] text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> Chargement des demandes…
              </div>
            ) : visible.length === 0 ? (
              <div className="mt-10 rounded-[10px] border border-dashed border-border p-10 text-center">
                <p className="text-[14px] text-muted-foreground">Aucune demande dans cette catégorie pour le moment.</p>
              </div>
            ) : (
              <div className="mt-8 grid gap-4 lg:grid-cols-2">
                {visible.map((booking) => (
                  <BookingRow
                    key={booking.id}
                    booking={booking}
                    onStatus={handleStatus}
                    updating={updatingId === booking.id}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}