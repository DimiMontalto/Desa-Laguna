import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import BrandLogo from "@/components/site/BrandLogo";
import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export default function SiteHeader() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);

  const links = [
    { label: t("Accueil", "Home"), to: "/" },
    { label: t("Villas", "Villas"), to: "/villas" },
    { label: t("Disponibilités", "Availability"), to: "/availability" },
    { label: t("Le domaine", "The estate"), to: "/complexe" },
    { label: t("Investissement", "Investment"), to: "/investment" },
    { label: t("Réalisations", "Track record"), to: "/track-record" },
    { label: t("À propos", "About"), to: "/about" },
    { label: "FAQ", to: "/faq" },
  ];

  const switcher = (
    <div
      className="flex items-center gap-0.5 rounded-full border border-border p-0.5"
      role="group"
      aria-label={t("Langue", "Language")}
    >
      {["en", "fr"].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`h-7 w-8 rounded-full text-[10px] uppercase tracking-[0.12em] transition-colors ${
            lang === code ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="container-x flex h-[102px] items-center justify-between gap-4 sm:h-[132px]">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <BrandLogo className="h-[76px] sm:h-[108px]" />
          <span className="hidden text-[9px] uppercase tracking-[0.3em] text-muted-foreground 2xl:inline">
            Nusa Lembongan
          </span>
        </Link>

        <nav className="hidden items-center gap-3 2xl:flex">
          {links.map((link) => (
            <Link
              key={`${link.to}-${link.hash || "top"}`}
              to={link.to}
              hash={link.hash}
              className="whitespace-nowrap text-[11px] uppercase tracking-[0.10em] text-muted-foreground transition-colors hover:text-foreground"
              activeOptions={{ exact: true, includeHash: Boolean(link.hash) }}
              activeProps={{ className: "text-foreground" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {switcher}
          <Link
            to="/reserver"
            search={{ type: "visite" }}
            className="hidden min-h-11 items-center whitespace-nowrap rounded-[3px] bg-primary px-4 text-[11px] font-medium uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-foreground sm:inline-flex"
          >
            {t("Réserver une visite", "Book a Visit")}
          </Link>
          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="hidden min-h-11 items-center whitespace-nowrap rounded-[3px] border border-foreground px-4 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-foreground hover:text-background 2xl:inline-flex">
            {t("Nous contacter", "Contact Us")}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-border 2xl:hidden"
            aria-label={open ? t("Fermer le menu", "Close menu") : t("Ouvrir le menu", "Open menu")}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background 2xl:hidden">
          <nav className="container-x flex max-h-[calc(100dvh-140px)] flex-col overflow-y-auto py-2">
            {links.map((link) => (
              <Link
                key={`${link.to}-${link.hash || "top"}`}
                to={link.to}
                hash={link.hash}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3 text-[12px] uppercase tracking-[0.16em] text-muted-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/reserver"
              search={{ type: "visite" }}
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex h-11 items-center justify-center rounded-[3px] bg-primary text-[11px] uppercase tracking-[0.16em] text-primary-foreground"
            >
              {t("Réserver une visite", "Book a Visit")}
            </Link>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="mt-2 inline-flex h-11 items-center justify-center rounded-[3px] border border-foreground text-[11px] uppercase tracking-[0.16em]">
              {t("Nous contacter", "Contact Us")}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}