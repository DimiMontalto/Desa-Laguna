import { Link, useRouterState } from "@tanstack/react-router";
import BrandLogo from "@/components/site/BrandLogo";
import SiteAnalytics from "@/components/site/SiteAnalytics";
import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";
import { LEGAL_DOCUMENTS, legalLanguage, legalLanguageSearch } from "@/lib/legal-documents";

const legalLabels = { en: "Legal documents", fr: "Documents juridiques", id: "Dokumen hukum" };
const legalPaths = ["/terms-and-conditions", "/privacy", "/cookie-policy", "/legal-notice"];
const footerLink = "inline-flex min-h-8 max-w-full items-center break-words text-sm text-bay-sand/90 decoration-bay-sand/50 underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground";
const footerTitle = "font-ui text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground";

export default function SiteFooter() {
  const { lang, t } = useLang();
  const documentLanguage = useRouterState({
    select: ({ location }) => LEGAL_DOCUMENTS[location.pathname] ? legalLanguage(location.search) : lang,
  });

  const discoveryLinks = [
    { to: "/", label: t("Accueil", "Home") },
    { to: "/villas", hash: "villa", label: t("Les villas", "The villas") },
    { to: "/availability", label: t("Disponibilités", "Availability") },
    { to: "/complexe", label: t("Le domaine", "The estate") },
    { to: "/faq", label: "FAQ" },
    { to: "/investment", label: t("Investissement", "Investment") },
    { to: "/australia", label: t("Acheter depuis l’Australie", "Buy from Australia") },
    { to: "/track-record", label: t("Résultats de la phase 1", "Phase 1 track record") },
    { to: "/about", label: t("À propos", "About us") },
    { to: "/villas", hash: "localisation", label: t("Nous trouver", "Find us") },
  ];

  return (
    <footer id="site-footer" className="bg-bay-lagoon text-bay-sand">
      <div className="container-x">
        <div className="grid gap-x-10 gap-y-8 py-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)_minmax(0,1fr)] lg:items-center lg:gap-x-12 lg:py-9">
          <div className="flex flex-col items-center text-center sm:col-span-2 lg:order-2 lg:col-span-1">
            <Link
              to="/"
              className="inline-flex focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
            >
              <BrandLogo compact className="h-28 brightness-0 invert sm:h-32" />
            </Link>
            <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-bay-sand/90 sm:max-w-[37ch]">
              {t(
                "Villas avec piscine privée à Mushroom Bay, sur l’île de Nusa Lembongan.",
                "Private pool villas in Mushroom Bay on the island of Nusa Lembongan."
              )}
            </p>
          </div>

          <nav aria-labelledby="footer-discover" className="min-w-0 lg:order-1">
            <h2 id="footer-discover" className={footerTitle}>{t("Découvrir", "Discover")}</h2>
            <ul className="mt-3 grid grid-flow-col grid-cols-2 grid-rows-5 items-center gap-x-3 sm:gap-x-5">
              {discoveryLinks.map(({ to, hash, label }) => (
                <li key={hash ?? to}>
                  <Link to={to} hash={hash} className={footerLink}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="footer-contact" className="border-t border-bay-sand/20 pt-6 sm:border-0 sm:pt-0 sm:text-right lg:order-3">
            <h2 id="footer-contact" className={footerTitle}>Contact</h2>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-10 items-center border-b border-primary-foreground text-sm font-semibold text-bay-sand hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
            >
              {t("Nous contacter", "Contact Us")}
            </a>
            <ul className="mt-2">
              <li>
                <Link to="/reserver" search={{ type: "visite" }} className={footerLink}>
                  {t("Réserver une visite", "Book a Visit")}
                </Link>
              </li>
              <li>
                <Link to="/brochure" className={footerLink}>
                  {t("Demander le dossier investisseur", "Request the investment brochure")}
                </Link>
              </li>
              <li>
                <a href="/villa-owner" className={footerLink}>{t("Connexion propriétaire & partenaires", "Owner & Partners Access")}</a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className={`${footerLink} [overflow-wrap:anywhere]`}>{CONTACT.email}</a>
              </li>
            </ul>
          </section>
        </div>

        <nav
          aria-label={legalLabels[documentLanguage]}
          lang={documentLanguage}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-0.5 border-y border-bay-sand/20 py-2"
        >
          {legalPaths.map((path) => (
            <Link
              key={path}
              to={path}
              search={legalLanguageSearch(documentLanguage)}
              className={footerLink}
            >
              {LEGAL_DOCUMENTS[path].labels[documentLanguage]}
            </Link>
          ))}
          <SiteAnalytics buttonClassName={footerLink} />
        </nav>

        <p className="mx-auto max-w-5xl py-4 text-center text-xs leading-relaxed text-bay-sand/75">
          {t(
            "Les projections de rendement sont illustratives et non contractuelles ; elles dépendent de l'occupation, des tarifs et des charges d'exploitation réelles. L’échéance du bail indiquée est août 2067, sous réserve de l’acte définitif.",
            "Return projections are illustrative and non-binding; they depend on actual occupancy, rates and operating costs. The stated lease end is August 2067, subject to the final agreement."
          )}
        </p>

        <div className="grid items-center gap-x-6 gap-y-1 border-t border-bay-sand/20 py-3 text-center text-xs text-bay-sand/80 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:text-left">
          <p>© {new Date().getFullYear()} Desa Laguna Villas</p>
          <p className="font-ui uppercase tracking-[0.14em]">
            {t("Nusa Lembongan · Bali, Indonésie", "Nusa Lembongan · Bali, Indonesia")}
          </p>
          <a href="#page-top" className={`${footerLink} justify-self-center md:justify-self-end`}>
            {t("Retour en haut", "Back to top")} <span aria-hidden="true" className="ml-1.5">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
