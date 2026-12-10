import { Link, useRouterState } from "@tanstack/react-router";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export default function MobileCtaBar() {
  const { t } = useLang();
  const path = useRouterState({ select: (state) => state.location.pathname });

  if (path === "/reserver") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden">
      <div className="flex items-center gap-2 px-3 py-2.5">
        <Link
          to="/reserver"
          search={{ type: "visite" }}
          className="inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1 px-1 text-center rounded-[3px] bg-primary text-[10.5px] font-medium uppercase tracking-[0.07em] text-primary-foreground"
        >
          <CalendarCheck className="h-4 w-4 shrink-0" strokeWidth={1.6} />
          {t("Réserver une visite", "Book a Visit")}
        </Link>
        <a
          href={CONTACT.whatsapp}
          target="_blank"
          rel="noreferrer"
          aria-label={t("Nous contacter", "Contact Us")}
          className="inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1 px-1 text-center rounded-[3px] border border-foreground text-[10.5px] font-medium uppercase tracking-[0.07em] text-foreground"
        >
          <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.6} />
          {t("Nous contacter", "Contact Us")}
        </a>
      </div>
    </div>
  );
}