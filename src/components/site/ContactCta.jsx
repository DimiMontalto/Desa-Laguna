import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export default function ContactCta() {
  const { t } = useLang();

  return (
    <section id="contact" className="scroll-mt-24 bg-foreground py-20 text-background sm:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-primary-foreground">
              {t("Parlons-en", "Let's talk")}
            </p>
            <h2 className="h2 mt-5 text-background">
              {t("Visitez la villa.", "Visit the villa.")}
              <br />
              {t("Repartez avec un plan.", "Leave with a plan.")}
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-[1.75] text-background/70">
              {t(
                "Une visite privée sur place, un appel avec les plans et les rendements, ou le dossier complet de la phase 3 : dites-nous où vous en êtes, nous organisons la suite.",
                "A private viewing on site, a call with the plans and the returns, or the full phase 3 dossier: tell us where you stand and we organise the rest."
              )}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/reserver"
                search={{ type: "visite" }}
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[3px] bg-primary-foreground px-6 text-[11px] font-medium uppercase tracking-[0.16em] text-foreground transition-colors hover:bg-background"
              >
                {t("Réserver une visite", "Book a Visit")}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[3px] border border-background/40 px-6 text-[11px] font-medium uppercase tracking-[0.16em] text-background transition-colors hover:border-background"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                {t("Nous contacter", "Contact Us")}
              </a>
            </div>
          </div>

          <div className="space-y-6 border-t border-background/20 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <a href={`mailto:${CONTACT.email}`} className="flex items-start gap-4 group">
              <Mail className="mt-1 h-4 w-4 text-primary-foreground" strokeWidth={1.5} />
              <span>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-background/50">
                  Email
                </span>
                <span className="mt-1 block text-[15px] text-background group-hover:text-primary-foreground">
                  {CONTACT.email}
                </span>
              </span>
            </a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="flex items-start gap-4 group">
              <MessageCircle className="mt-1 h-4 w-4 text-primary-foreground" strokeWidth={1.5} />
              <span>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-background/50">
                  WhatsApp
                </span>
                <span className="mt-1 block text-[15px] text-background group-hover:text-primary-foreground">
                  {CONTACT.phoneDisplay}
                </span>
              </span>
            </a>
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-4 w-4 text-primary-foreground" strokeWidth={1.5} />
              <span>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-background/50">
                  {t("Adresse", "Address")}
                </span>
                <span className="mt-1 block text-[15px] text-background">
                  Mushroom Bay, {t("Nusa Lembongan, Bali, Indonésie", "Nusa Lembongan, Bali, Indonesia")}
                </span>
              </span>
            </div>

            <p className="pt-4 text-[11.5px] leading-[1.7] text-background/50">
              {t(
                "Réponse sous 24 h. Visites sur rendez-vous, du lundi au samedi.",
                "Reply within 24 hours. Viewings by appointment, Monday to Saturday."
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}