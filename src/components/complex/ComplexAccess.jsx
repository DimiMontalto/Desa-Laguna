import { Link } from "@tanstack/react-router";
import { Clock, KeyRound, ShieldCheck, Sparkles } from "lucide-react";
import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export default function ComplexAccess() {
  const { t } = useLang();

  const rules = [
    {
      icon: KeyRound,
      title: t("Badge de résident", "Resident badge"),
      text: t(
        "Chaque résident, propriétaire ou locataire, reçoit un badge nominatif pour le portail et les équipements.",
        "Every resident, owner or tenant, receives a named badge for the gate and the facilities."
      ),
    },
    {
      icon: ShieldCheck,
      title: t("Aucun accès public", "No public access"),
      text: t(
        "Les équipements ne sont ni ouverts au public ni loués à la journée : on y entre sur présentation du badge de résident.",
        "The facilities are neither open to the public nor rented by the day: you enter on presentation of your resident badge."
      ),
    },
    {
      icon: Clock,
      title: t("Créneaux réservés", "Booked slots"),
      text: t(
        "Padel et lounge se réservent à la loge, d'une heure à la journée pour les repas partagés.",
        "Padel and the lounge are booked at the gatehouse, by the hour or for the day for shared meals."
      ),
    },
    {
      icon: Sparkles,
      title: t("Entretien inclus", "Upkeep included"),
      text: t(
        "Jardin, court de padel et terrain de pétanque sont entretenus par l'équipe du domaine, sur les charges annuelles.",
        "The garden, padel court and pétanque court are maintained by the estate team, covered by the annual charges."
      ),
    },
  ];

  return (
    <section className="py-20 sm:py-24">
      <div className="container-x">
        <div className="rounded-[16px] bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-primary-foreground/60">
                {t("Un accès réservé", "Reserved access")}
              </p>
              <h2 className="h2 mt-4 text-primary-foreground">
                {t("Le domaine se ferme, la vie continue.", "The estate closes, life goes on.")}
              </h2>
              <p className="mt-5 text-[14.5px] leading-[1.7] text-primary-foreground/70">
                {t(
                  "Le complexe n'est ni un club public ni un équipement de village : c'est le prolongement privé des villas, réservé aux résidents. Un portail contrôlé, un gardien présent 24 h/24 et des règles simples suffisent à le préserver.",
                  "The complex is neither a public club nor a village facility: it is the private extension of the villas, reserved for residents. A controlled gate, a guard on site 24/7 and simple rules are enough to preserve it."
                )}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/reserver"
                  search={{ type: "visite" }}
                  className="inline-flex h-11 items-center rounded-[3px] bg-background px-6 text-[11px] font-medium uppercase tracking-[0.16em] text-foreground transition-colors hover:bg-secondary"
                >
                  {t("Réserver une visite", "Book a viewing")}
                </Link>
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center rounded-[3px] border border-primary-foreground/40 px-6 text-[11px] uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {rules.map((rule) => (
                <div key={rule.title} className="border-t border-primary-foreground/20 pt-4">
                  <rule.icon className="h-4 w-4 text-primary-foreground/70" strokeWidth={1.4} />
                  <p className="mt-3 text-[13.5px] font-medium">{rule.title}</p>
                  <p className="mt-2 text-[12.5px] leading-[1.6] text-primary-foreground/65">{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-[11.5px] leading-[1.7] text-muted-foreground">
          {t(
            "Les équipements sont strictement réservés aux résidents du domaine : propriétaires et locataires, badge nominatif à l'appui. Le règlement intérieur précise les horaires et les conditions d'usage.",
            "Facilities are strictly reserved for the estate's residents: owners and tenants, with a named badge. The house rules set out the hours and conditions of use."
          )}
        </p>
      </div>
    </section>
  );
}