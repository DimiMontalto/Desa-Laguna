import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText, LockKeyhole } from "lucide-react";
import { getPartnerDocuments } from "@/lib/partner-documents";
import BrandLogo from "@/components/site/BrandLogo";

export const Route = createFileRoute("/_authed/partners")({
  validateSearch: (search) => ({ lang: search.lang === "fr" ? "fr" : "en" }),
  head: () => ({ meta: [{ title: "Partners Access — Desa Laguna" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: PartnersPage,
});

function PartnersPage() {
  const { lang } = Route.useSearch();
  const fr = lang === "fr";
  const t = (a, b) => fr ? a : b;
  const [result, setResult] = useState(null);
  const [error, setError] = useState(false);
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  useEffect(() => {
    let active = true;
    getPartnerDocuments().then(data => { if (active) setResult(data); }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, []);
  const rows = result?.documents || [];
  const visible = rows.filter(row => (category === "all" || category === row.category) && (row.fr + " " + row.en).toLowerCase().includes(query.toLowerCase()));
  const categories = { all: t("Tous", "All"), Commercial: t("Commercial", "Commercial"), Marketing: "Marketing", Legal: t("Juridique", "Legal"), Technical: t("Technique", "Technical") };
  const labels = { missing: t("À compléter", "Not provided"), preparing: t("En préparation", "In preparation"), review: t("En validation", "Under review"), available: t("Disponible", "Available"), expired: t("Expiré", "Expired") };
  const returnTo = "/partners?lang=" + lang;
  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:py-14">
      <header className="mx-auto mb-8 flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <a href="/"><BrandLogo className="h-20" /></a>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <a href="/partners?lang=fr" aria-current={fr ? "page" : undefined}>FR</a>
          <a href="/partners?lang=en" aria-current={!fr ? "page" : undefined}>EN</a>
          <a className="underline" href="/villa-owner">{t("Espace propriétaire", "Owner Access")}</a>
          {result?.authorized && <a className="underline" href="/signout-with-chatgpt?return_to=%2Fpartners">{t("Déconnexion", "Sign out")}</a>}
        </div>
      </header>
      {error ? <p role="alert" className="mx-auto max-w-xl rounded-lg border p-6">{t("Impossible de charger les documents. Contactez l’équipe.", "Unable to load the documents. Please contact the team.")}</p> :
      !result ? <p role="status" className="text-center">{t("Chargement sécurisé…", "Checking secure access…")}</p> :
      !result.authorized ? (
        <section className="mx-auto max-w-xl rounded-xl border border-border bg-card p-6 text-center sm:p-12">
          <LockKeyhole className="mx-auto mb-4 h-6 w-6 text-primary" />
          <h1 className="h2">Partners Access</h1>
          <p className="mt-4 text-muted-foreground">{t("Cet espace privé est réservé aux partenaires autorisés de Desa Laguna.", "This private space is reserved for authorized Desa Laguna partners.")}</p>
          <a className="mt-6 inline-flex rounded bg-primary px-5 py-3 text-primary-foreground" href={"/signin-with-chatgpt?return_to=" + encodeURIComponent(returnTo)}>{t("Se connecter avec ChatGPT", "Sign in with ChatGPT")}</a>
        </section>
      ) : (
        <section className="mx-auto max-w-6xl">
          <p className="eyebrow">Partners Access</p>
          <h1 className="h2 mt-3">{t("Centre de documents", "Document Center")}</h1>
          <p className="mt-3 text-muted-foreground">{t("Retrouvez les ressources et leur statut de validation.", "Find project resources and their validation status.")}</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[[t("Documents", "Documents"), rows.length], [t("Disponibles", "Available"), rows.filter(r => r.status === "available").length], [t("À compléter / valider", "Outstanding"), rows.filter(r => r.status !== "available").length]].map(([label, count]) => <div key={label} className="min-w-0 rounded-lg border border-border bg-card p-4"><p className="text-sm text-muted-foreground">{label}</p><p className="mt-2 text-3xl text-primary">{count}</p></div>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <input className="min-w-0 flex-1 rounded border border-border bg-card px-3 py-2" aria-label={t("Rechercher un document", "Search documents")} placeholder={t("Rechercher…", "Search…")} value={query} onChange={e => setQuery(e.target.value)} />
            <select className="max-w-full rounded border border-border bg-card p-2" aria-label={t("Catégorie", "Category")} value={category} onChange={e => setCategory(e.target.value)}>{Object.entries(categories).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select>
          </div>
          <div className="mt-4 divide-y divide-border rounded-xl border border-border bg-card">
            {visible.map(row => (
              <article key={row.id} className="flex flex-wrap items-center gap-3 p-4 sm:p-5">
                <FileText className="h-5 w-5 shrink-0 text-primary" />
                <div className="min-w-0 flex-1"><h2 className="font-medium break-words">{fr ? row.fr : row.en}</h2><p className="mt-1 text-xs text-muted-foreground">{categories[row.category]}{row.updated ? " · " + row.updated : ""}</p></div>
                <span className="rounded-full border border-border px-3 py-1 text-xs">{labels[row.status]}</span>
                {row.url ? <a href={row.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded border border-primary px-3 py-2 text-sm text-primary"><Download className="h-4 w-4"/>{t("Ouvrir / télécharger", "Open / download")}</a> : <span className="text-xs text-muted-foreground">{t("Non disponible", "Unavailable")}</span>}
              </article>
            ))}
            {!visible.length && <p className="p-5 text-sm text-muted-foreground">{t("Aucun résultat", "No matching documents")}</p>}
          </div>
        </section>
      )}
    </main>
  );
}
