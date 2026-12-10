import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { BROCHURE_INTERESTS } from "@/lib/brochure-data";
import { changeBrochureStatus, getBrochureLeads } from "@/lib/brochure-fns";

const attributionLabels = {
  utm_source: "Source",
  utm_medium: "Canal",
  utm_campaign: "Campagne",
  utm_content: "Annonce",
  utm_term: "Mot-clé",
};

const dateFormat = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" });

export default function BrochureLeadQueue() {
  const [items, setItems] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [statusError, setStatusError] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  async function load(cursor = null) {
    setLoading(true);
    setLoadError(false);
    try {
      const page = await getBrochureLeads({ data: cursor });
      setItems((current) => cursor ? [...current, ...page.items] : page.items);
      setNextCursor(page.nextCursor);
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function changeStatus(id, status) {
    setUpdatingId(id);
    setStatusError(false);
    try {
      await changeBrochureStatus({ data: { id, status } });
      setItems((current) => current.map((lead) => lead.id === id ? { ...lead, status } : lead));
    } catch {
      setStatusError(true);
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <section aria-labelledby="brochure-queue-title">
      <h1 id="brochure-queue-title" className="h2">Demandes de dossier</h1>
      {loadError && <p role="alert" className="mt-4 text-sm text-destructive">Impossible de charger les demandes de dossier.</p>}
      {statusError && <p role="alert" className="mt-4 text-sm text-destructive">Impossible de modifier le statut de cette demande.</p>}

      {items.length > 0 && (
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {items.map((lead) => (
            <BrochureLeadCard key={lead.id} lead={lead} onStatus={changeStatus} updating={updatingId !== null} />
          ))}
        </div>
      )}

      {loading ? (
        <p role="status" className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
          <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> Chargement des demandes…
        </p>
      ) : loadError || nextCursor ? (
        <button onClick={() => load(nextCursor)} type="button" className="mt-6 rounded-sm border border-border px-4 py-2 text-sm hover:border-foreground">
          {loadError ? "Réessayer" : "Charger les demandes précédentes"}
        </button>
      ) : items.length === 0 && (
        <p className="mt-6 rounded-lg border border-dashed border-border p-6 text-sm text-muted-foreground">Aucune demande de dossier reçue.</p>
      )}
    </section>
  );
}

function BrochureLeadCard({ lead, onStatus, updating }) {
  const sent = lead.status === "envoye";
  const preferredLanguage = lead.locale === "en" ? "Anglais" : "Français";
  return (
    <article className="min-w-0 rounded-lg border border-border bg-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="break-words text-base font-medium">{lead.full_name}</p>
        <time dateTime={lead.created_date} className="text-xs text-muted-foreground">{dateFormat.format(new Date(lead.created_date))}</time>
      </div>
      <p className="mt-1 break-words text-sm text-muted-foreground">
        <a href={`mailto:${lead.email}`} className="underline underline-offset-4 hover:text-primary">{lead.email}</a>
        {lead.phone && (
          <>
            {" · "}
            <a href={`https://wa.me/${lead.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-primary">{lead.phone}</a>
          </>
        )}
      </p>
      <p className="mt-4 text-sm">{BROCHURE_INTERESTS[lead.interest].fr} · {preferredLanguage}</p>

      {Object.keys(lead.attribution).length > 0 && (
        <dl className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
          {Object.entries(lead.attribution).map(([key, value]) => (
            <div key={key} className="min-w-0">
              <dt className="font-medium">{attributionLabels[key]}</dt>
              <dd className="break-words">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <span className="text-xs text-muted-foreground">{sent ? "Dossier envoyé" : "Nouvelle demande"}</span>
        <button
          type="button"
          disabled={updating}
          onClick={() => onStatus(lead.id, sent ? "nouveau" : "envoye")}
          className="rounded-sm border border-border px-3 py-2 text-xs hover:border-primary hover:text-primary disabled:opacity-40"
        >
          {sent ? "Remettre en attente" : "Marquer comme envoyé"}
        </button>
      </div>
    </article>
  );
}
