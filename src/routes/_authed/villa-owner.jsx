import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Building2, CalendarDays, Handshake, LockKeyhole } from "lucide-react";
import BrandLogo from "@/components/site/BrandLogo";
import { getOwnerAccess } from "@/lib/owner-access";

export const Route = createFileRoute("/_authed/villa-owner")({
  validateSearch: (search) => ({ lang: search.lang === "en" ? "en" : "fr" }),
  head: () => ({ meta: [{ title: "Owner Access — Desa Laguna" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: OwnerPage,
});

const card = "min-w-0 rounded-xl border border-[#dcd2c0] bg-[#f9f6ef] p-5 sm:p-9";
const button = "inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded bg-[#104b42] px-5 py-3 text-sm font-medium text-white hover:bg-[#0a3831] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

function OwnerPage() {
  const { lang } = Route.useSearch();
  const fr = lang === "fr";
  const t = (a, b) => fr ? a : b;
  const [access, setAccess] = useState(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    getOwnerAccess().then(data => { if (active) setAccess(data); }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, []);
  const returnTo = "/villa-owner?lang=" + lang;
  const status = { paid: t("Payé", "Paid"), due: t("À régler", "Due"), upcoming: t("À venir", "Upcoming"), pending: t("À confirmer", "Pending") };
  const fmt = (value, currency) => {
    if (value === null || !currency) return "—";
    try { return new Intl.NumberFormat(fr ? "fr-FR" : "en-GB", { style: "currency", currency }).format(value); }
    catch { return "—"; }
  };
  return (
    <main className="min-h-screen bg-[#f1ede4] px-4 py-6 text-[#104b42] sm:py-10">
      <header className="mx-auto mb-6 flex max-w-5xl flex-wrap items-center justify-between gap-4 text-sm">
        <a href="/" className="inline-flex items-center gap-2 hover:underline"><ArrowLeft className="h-4 w-4"/>{t("Retour au site", "Back to website")}</a>
        <nav aria-label={t("Langue et connexion", "Language and access")} className="flex flex-wrap items-center gap-4">
          <a href="/villa-owner?lang=fr" aria-current={fr ? "page" : undefined}>FR</a>
          <a href="/villa-owner?lang=en" aria-current={!fr ? "page" : undefined}>EN</a>
          {access?.signedIn && <a href={"/signout-with-chatgpt?return_to=" + encodeURIComponent(returnTo)} className="underline">{t("Déconnexion", "Sign out")}</a>}
        </nav>
      </header>
      <div className="mx-auto max-w-5xl">
        <div className="mb-7 text-center">
          <BrandLogo className="mx-auto h-24" />
          <p className="mt-4 text-xs uppercase tracking-[0.24em] text-[#526760]">{t("Espace privé Desa Laguna", "Desa Laguna private access")}</p>
        </div>
        <div className={access?.owner ? "grid gap-5" : "grid gap-5 md:grid-cols-2"}>
          <section className={card}>
            <h1 className="font-heading text-[clamp(2.5rem,5vw,4rem)] leading-tight">Owner Access</h1>
            <p className="mt-4 text-sm leading-relaxed text-[#425d56]">{t("Suivez l’avancement de votre villa, votre échéancier, les paiements effectués et vos prochains versements.", "Follow your villa’s construction, payment schedule, completed payments and upcoming instalments.")}</p>
            {error ? <p role="alert" className="mt-6 text-sm">{t("Impossible de vérifier votre accès. Veuillez réessayer.", "Unable to verify access. Please retry.")}</p> : !access ? <p role="status" className="mt-6 text-sm">{t("Vérification de votre accès…", "Checking your access…")}</p> : !access.owner ? (
              <div className="mt-6">
                {access.signedIn && <p role="status" className="mb-4 text-sm">{t("Votre espace propriétaire n’est pas encore activé. Contactez l’équipe Desa Laguna.", "Your owner account has not been activated. Please contact the Desa Laguna team.")}</p>}
                <a className={button} href={"/signin-with-chatgpt?return_to=" + encodeURIComponent(returnTo)}><LockKeyhole className="h-4 w-4"/>{access.signedIn ? t("Changer de compte", "Switch account") : t("Connexion sécurisée", "Secure sign in")}</a>
              </div>
            ) : <p className="mt-6 font-medium">{t("Bienvenue", "Welcome")}{access.owner.name ? ", " + access.owner.name : ""}.</p>}
            <div className="mt-6 border-t border-[#dcd2c0] pt-5">
              <p className="text-xs text-[#425d56]">{t("Vous avez déjà un compte de suivi de chantier Villa Track ?", "Already have a Villa Track construction account?")}</p>
              <a className="mt-2 inline-flex items-center gap-2 text-sm underline underline-offset-4" href="https://www.villatrack.org/login">{t("Ouvrir Villa Track", "Open Villa Track")}<ArrowUpRight className="h-4 w-4"/></a>
            </div>
          </section>
          {access?.owner && (
            <section className={card}>
              <h2 className="h3">{t("Mes villas", "My villas")}</h2>
              {!access.owner.villas.length && <p className="mt-4 text-sm">{t("Aucune villa attribuée pour le moment.", "No villas assigned yet.")}</p>}
              <div className="mt-5 grid gap-5">
                {access.owner.villas.map((villa, i) => (
                  <article key={i} className="min-w-0 rounded-lg border border-[#dcd2c0] p-4 sm:p-6">
                    <h3 className="flex flex-wrap items-center gap-2 font-heading text-2xl"><Building2 className="h-5 w-5"/>{villa.name || t("Villa", "Villa")}</h3>
                    <p className="mt-2 text-sm text-[#425d56]">{villa.stage || t("Étape à confirmer", "Stage to be confirmed")}{villa.updated ? " · " + villa.updated : ""}</p>
                    <div className="mt-4 flex justify-between gap-2 text-sm"><span>{t("Avancement du chantier", "Construction progress")}</span><span>{villa.progress === null ? "—" : villa.progress + "%"}</span></div>
                    {villa.progress !== null && <progress className="mt-2 h-2 w-full accent-[#104b42]" max="100" value={villa.progress} aria-label={t("Avancement du chantier", "Construction progress")}/>}
                    <h4 className="mt-6 flex items-center gap-2 font-medium"><CalendarDays className="h-4 w-4"/>{t("Échéancier et paiements", "Payment schedule")}</h4>
                    {!villa.payments.length && <p className="mt-3 text-sm text-[#425d56]">{t("Échéancier non renseigné.", "Payment schedule not provided.")}</p>}
                    <div className="mt-3 divide-y divide-[#dcd2c0]">
                      {villa.payments.map((payment, j) => <div key={j} className="grid gap-2 py-3 text-sm sm:grid-cols-2"><div><p className="font-medium break-words">{payment.label}</p><p className="text-xs text-[#425d56]">{payment.dueDate || t("Date à confirmer", "Date to be confirmed")} · {status[payment.status]}</p></div><div className="sm:text-right"><p>{t("Montant", "Amount")}: {fmt(payment.amount, villa.currency)}</p><p className="text-xs text-[#425d56]">{t("Versé", "Paid")}: {fmt(payment.paidAmount, villa.currency)}</p></div></div>)}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
          <section className={card}>
            <Handshake className="mb-3 h-7 w-7" strokeWidth={1.4}/>
            <h2 className="font-heading text-[clamp(2rem,4vw,3.25rem)] leading-tight">Partners Access</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#425d56]">{t("Retrouvez les présentations, prestations, photos, permis, actes, zonage, plans et ressources commerciales.", "Access presentations, inclusions, photos, permits, deeds, zoning, plans and sales resources.")}</p>
            <a className={button + " mt-6"} href={"/partners?lang=" + lang}>{t("Accès partenaires", "Partners access")}<ArrowUpRight className="h-4 w-4"/></a>
          </section>
        </div>
      </div>
    </main>
  );
}
