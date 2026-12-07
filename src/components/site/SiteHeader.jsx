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
    { label: t("La villa", "The villa"), to: "/villas" },
    { label: t("Le complexe", "The complex"), to: "/complexe" },
    { label: t("Disponibilités", "Availability"), to: "/villas", hash: "parcelles" },
    { label: t("Photos", "Photos"), to: "/villas", hash: "galerie" },
    { label: "FAQ", to: "/faq" },
  ];

  const switcher = (
    <div
      className="flex items-center gap-0.5 rounded-full border border-border p-0.5"
      role="group"
      aria-label={t("Langue", "Language")}
    >
      {["fr", "en"].map((code) => (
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
          <span className="hidden text-[9px] uppercase tracking-[0.3em] text-muted-foreground sm:inline">
            Nusa Lembongan
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <Link
              key={`${link.to}-${link.hash || "top"}`}
              to={link.to}
              hash={link.hash}
              className="text-[12px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {switcher}
          <a
            href={CONTACT.whatsappCall}
            target="_blank"
            rel="noreferrer"
            className="hidden h-10 items-center rounded-[3px] bg-primary px-5 text-[11px] font-medium uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-foreground lg:inline-flex"
          >
            {t("Réserver un appel", "Book a call")}
          </a>
          <Link
            to="/reserver"
            className="hidden h-10 items-center rounded-[3px] border border-foreground px-5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors hover:bg-foreground hover:text-background sm:inline-flex"
          >
            {t("Visiter", "Viewing")}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-border lg:hidden"
            aria-label={open ? t("Fermer le menu", "Close menu") : t("Ouvrir le menu", "Open menu")}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="container-x flex flex-col py-2">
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
            <a
              href={CONTACT.whatsappCall}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex h-11 items-center justify-center rounded-[3px] bg-primary text-[11px] uppercase tracking-[0.16em] text-primary-foreground"
            >
              {t("Réserver un appel", "Book a call")}
            </a>
            <Link
              to="/reserver"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-[3px] border border-foreground text-[11px] uppercase tracking-[0.16em]"
            >
              {t("Réserver une visite", "Book a viewing")}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}