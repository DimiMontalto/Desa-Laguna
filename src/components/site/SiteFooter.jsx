import { Link } from "@tanstack/react-router";
import BrandLogo from "@/components/site/BrandLogo";
import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export default function SiteFooter() {
  const { t } = useLang();

  return (
    <footer className="border-t border-border bg-card">
      <div className="container-x py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <BrandLogo className="h-32" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t(
                "Une communauté de villas les pieds dans l'eau, à Mushroom Bay, Nusa Lembongan. Vivre l'île, louer, transmettre — jusqu'en 2067.",
                "A community of beachfront villas in Mushroom Bay, Nusa Lembongan. Live on the island, rent it out, pass it on — through 2067."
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
                <Link to="/villas" hash="parcelles" className="text-foreground/80 hover:text-primary">
                  {t("Les 5 villas", "The 5 villas")}
                </Link>
              </li>
              <li>
                <Link to="/complexe" className="text-foreground/80 hover:text-primary">
                  {t("Le complexe & ses équipements", "The complex & facilities")}
                </Link>
              </li>
              <li>
                <Link to="/villas" hash="investissement" className="text-foreground/80 hover:text-primary">
                  {t("Rendements locatifs", "Rental returns")}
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
              <li className="text-muted-foreground">
                {t("Nusa Lembongan, Bali, Indonésie", "Nusa Lembongan, Bali, Indonesia")}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            {t(
              "Desa Laguna — Nusa Lembongan, Bali. Les projections de rendement sont illustratives et non contractuelles ; elles dépendent de l'occupation, des tarifs et des charges d'exploitation réelles. Le régime est un leasehold jusqu'en août 2067.",
              "Desa Laguna — Nusa Lembongan, Bali. Return projections are illustrative and non-binding; they depend on actual occupancy, rates and operating costs. Tenure is leasehold until August 2067."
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