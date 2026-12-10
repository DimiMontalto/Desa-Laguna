import { Link, useRouterState } from "@tanstack/react-router";
import BrandLogo from "@/components/site/BrandLogo";
import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";
import { LEGAL_DOCUMENTS, legalLanguage, legalLanguageSearch } from "@/lib/legal-documents";

const legalLabels = { en: "Legal documents", fr: "Documents juridiques", id: "Dokumen hukum" };

export default function SiteFooter() {
  const { lang, t } = useLang();
  const documentLanguage = useRouterState({
    select: ({ location }) => LEGAL_DOCUMENTS[location.pathname] ? legalLanguage(location.search) : lang,
  });

  return (
    <footer className="border-t border-border bg-card">
      <div className="container-x py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <BrandLogo className="h-32" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t(
                "Un domaine de villas avec piscine privée près de Mushroom Bay, à Nusa Lembongan.",
                "An estate of private pool villas near Mushroom Bay in Nusa Lembongan."
              )}
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              {t("Explorer", "Explore")}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/villas" hash="villa" className="text-foreground/80 hover:text-primary">
                  {t("La villa phase 3", "The phase 3 villa")}
                </Link>
              </li>
              <li>
                <Link to="/availability" className="text-foreground/80 hover:text-primary">
                  {t("Disponibilités", "Availability")}
                </Link>
              </li>
              <li>
                <Link to="/complexe" className="text-foreground/80 hover:text-primary">
                  {t("Le complexe & ses équipements", "The complex & facilities")}
                </Link>
              </li>
              <li>
                <Link to="/investment" className="text-foreground/80 hover:text-primary">
                  {t("Rendements locatifs", "Rental returns")}
                </Link>
              </li>
              <li>
                <Link to="/australia" className="text-foreground/80 hover:text-primary">
                  {t("Investir depuis l’Australie", "Investing from Australia")}
                </Link>
              </li>
              <li>
                <Link to="/track-record" className="text-foreground/80 hover:text-primary">
                  {t("Résultats de la phase 1", "Phase 1 track record")}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-foreground/80 hover:text-primary">
                  {t("À propos de Desa Laguna", "About Desa Laguna")}
                </Link>
              </li>
              <li>
                <Link to="/villas" hash="localisation" className="text-foreground/80 hover:text-primary">
                  {t("Nous trouver", "Find us")}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-foreground/80 hover:text-primary">
                  {t("Questions fréquentes", "Frequently asked questions")}
                </Link>
              </li>
              <li>
                <Link to="/reserver" search={{ type: "visite" }} className="text-foreground/80 hover:text-primary">
                  {t("Réserver une visite", "Book a viewing")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              {t("Contact", "Contact")}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href={`mailto:${CONTACT.email}`} className="text-foreground/80 hover:text-primary">
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="text-foreground/80 hover:text-primary">
                  WhatsApp {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <Link to="/brochure" className="text-foreground/80 hover:text-primary">
                  {t("Demander le dossier investisseur", "Request the investment brochure")}
                </Link>
              </li>
              <li className="text-muted-foreground">
                {t("Nusa Lembongan, Bali, Indonésie", "Nusa Lembongan, Bali, Indonesia")}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <nav
            aria-label={legalLabels[documentLanguage]}
            lang={documentLanguage}
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm"
          >
            {Object.entries(LEGAL_DOCUMENTS).map(([path, { labels }]) => (
              <Link
                key={path}
                to={path}
                search={legalLanguageSearch(documentLanguage)}
                className="inline-flex min-h-10 items-center text-foreground/80 underline underline-offset-4 hover:text-primary"
              >
                {labels[documentLanguage]}
              </Link>
            ))}
          </nav>
          <p className="mt-5 text-[11px] leading-relaxed text-muted-foreground">
            {t(
              "Desa Laguna — Nusa Lembongan, Bali. Les projections de rendement sont illustratives et non contractuelles ; elles dépendent de l'occupation, des tarifs et des charges d'exploitation réelles. L’échéance du bail indiquée est août 2067, sous réserve de l’acte définitif.",
              "Desa Laguna — Nusa Lembongan, Bali. Return projections are illustrative and non-binding; they depend on actual occupancy, rates and operating costs. The stated lease end is August 2067, subject to the final agreement."
            )}
          </p>
          <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            © {new Date().getFullYear()} Desa Laguna Villas
          </p>
        </div>
      </div>
    </footer>
  );
}
