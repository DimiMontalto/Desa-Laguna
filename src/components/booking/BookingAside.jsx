import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export default function BookingAside() {
  const { t } = useLang();

  return (
    <aside className="lg:sticky lg:top-24">
      <div className="rounded-[12px] bg-foreground p-7 text-background">
        <p className="text-[10px] uppercase tracking-[0.24em] text-primary-foreground">
          {t("Visite privée", "Private viewing")}
        </p>
        <p className="mt-4 font-heading text-[24px] leading-[1.2]">
          {t("Une heure sur place, plans à l'appui.", "One hour on site, plans in hand.")}
        </p>

        <div className="mt-6 space-y-3 border-t border-background/20 pt-5 text-[13px] text-background/75">
          <p>
            {t(
              "Au programme : une villa livrée, le domaine, le terrain de padel et le terrain de pétanque, puis les plans et la villa qui vous intéresse.",
              "On the agenda: a delivered villa, the estate, the padel court and the pétanque court, then the plans and the villa you have in mind."
            )}
          </p>
          <p className="text-background/50">
            {t(
              "Rendez-vous à Mushroom Bay. Nous confirmons l'heure exacte et le point de rencontre par WhatsApp.",
              "Meeting point in Mushroom Bay. We confirm the exact time and place on WhatsApp."
            )}
          </p>
        </div>

        <div className="mt-7 space-y-2 border-t border-background/20 pt-5 text-[12px] text-background/60">
          <p>
            {t("Prix fixe : 297 000 USD hors mobilier et frais d’acquisition.", "Fixed price: USD 297,000 excluding furnishing and acquisition costs.")}
          </p>
          <p>{t("Réponse sous 24 h, en français ou en anglais.", "Reply within 24 hours, in French or English.")}</p>
          <p>
            {t("Une question immédiate ?", "A question right now?")}{" "}
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="text-primary-foreground underline underline-offset-4"
            >
              {t("Nous contacter", "Contact Us")}
            </a>
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-[12px] border border-border bg-card p-6">
        <p className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
          {t("Adresse", "Address")}
        </p>
        <p className="mt-3 text-[13.5px] leading-[1.7]">
          Desa Laguna
          <br />
          Mushroom Bay, Nusa Lembongan
          <br />
          {t("Bali, Indonésie", "Bali, Indonesia")}
        </p>
      </div>
    </aside>
  );
}