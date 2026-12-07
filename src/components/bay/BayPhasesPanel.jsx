import { useLang } from "@/lib/i18n";

const FACILITIES = [
  { fr: "Court de padel", en: "Padel court" },
  { fr: "Terrain de pétanque", en: "Pétanque court" },
  { fr: "Activity lounge", en: "Activity lounge" },
  { fr: "Barbecue", en: "Barbecue" },
];

export default function BayPhasesPanel() {
  const { t } = useLang();

  return (
    <div className="mt-10 grid gap-9 rounded-[14px] bg-bay-lagoon p-7 text-bay-sand sm:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:p-14">
      <div>
        <p className="bay-eyebrow text-bay-sand/60">{t("Phases 1 & 2 — complètes", "Phases 1 & 2 — complete")}</p>
        <p className="bay-display mt-5 text-[clamp(2.8rem,5vw,4.6rem)]">
          {t("10 / 15", "10 / 15")}
        </p>
        <p className="bay-lead mt-2 text-bay-sand/70">
          {t("villas déjà acquises sur le domaine", "villas already acquired in the estate")}
        </p>
        <div className="mt-6 h-[3px] w-full overflow-hidden bg-bay-sand/20">
          <div className="h-full w-2/3 bg-bay-coral" />
        </div>
        <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-bay-sand/50">
          {t("Cinq villas restantes · phase 3", "Five villas remaining · phase 3")}
        </p>
      </div>

      <div>
        <p className="bay-lead max-w-[62ch] text-bay-sand/85">
          {t(
            "La phase 1 s'est vendue en totalité, avec six villas acquises, et la phase 2 a été prise dans son ensemble par un groupe d'investisseurs privés. Forts de cette confiance, nous ouvrons la phase 3 à de nouveaux acquéreurs : cinq villas pour prendre part à ce complexe unique de Nusa Lembongan.",
            "Phase 1 sold out entirely, with six villas acquired, and phase 2 was taken as a whole by a group of private investors. Building on that trust, we are opening phase 3 to new buyers: five villas to take part in this unique complex in Nusa Lembongan."
          )}
        </p>

        <div className="mt-8 border-t border-bay-sand/20 pt-7">
          <p className="bay-eyebrow text-bay-coral">{t("L'espace communautaire", "The community space")}</p>
          <h3 className="mt-3 font-heading text-[clamp(1.5rem,2.4vw,2.15rem)] font-light leading-[1.15] tracking-[-0.01em]">
            {t("Un club de quartier, réservé aux résidents.", "A neighbourhood club, for residents only.")}
          </h3>
          <p className="bay-lead mt-4 max-w-[62ch] text-bay-sand/75">
            {t(
              "Au centre du domaine, un espace partagé pensé pour vivre ensemble : un court de padel, un terrain de pétanque, un activity lounge avec grande table et coins de lecture, et un barbecue pour les soirs sans programme. Les enfants y jouent pendant que les parents terminent une partie — et chacun se retrouve autour du feu en fin de journée. Accès strictement réservé aux résidents et à leurs invités : pas de public, pas de file d'attente.",
              "At the centre of the estate, a shared space built for living together: a padel court, a pétanque court, an activity lounge with a long table and reading corners, and a barbecue for unplanned evenings. Children play while parents finish a game — and everyone gathers around the fire at the end of the day. Access strictly reserved for residents and their guests: no public, no queues."
            )}
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
            {FACILITIES.map((facility) => (
              <li
                key={facility.en}
                className="border-t border-bay-sand/20 pt-2.5 text-[11px] uppercase tracking-[0.14em] text-bay-sand/70"
              >
                {t(facility.fr, facility.en)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}