import { useLang } from "@/lib/i18n";
import {
  ESTATE_VILLA_COUNT,
  PHASE1_COUNT,
  PHASE2_COUNT,
  PHASE3_AVAILABLE_COUNT,
  PHASE3_COUNT,
  PHASE3_OPTION_COUNT,
} from "@/lib/villas";

const FACILITIES = [
  { fr: "Court de padel", en: "Padel court" },
  { fr: "Terrain de pétanque", en: "Pétanque court" },
  { fr: "Salon extérieur", en: "Outdoor lounge" },
  { fr: "Barbecue", en: "Barbecue" },
];

export default function BayPhasesPanel() {
  const { t } = useLang();
  const phases = [
    { label: t("Phase 1", "Phase 1"), detail: t(`${PHASE1_COUNT} villas construites et vendues`, `${PHASE1_COUNT} villas completed and sold`) },
    { label: t("Phase 2", "Phase 2"), detail: t(`${PHASE2_COUNT} villas pour investisseurs privés`, `${PHASE2_COUNT} villas for private investors`) },
    {
      label: t("Phase 3", "Phase 3"),
      detail: t(
        `${PHASE3_COUNT} villas · ${PHASE3_AVAILABLE_COUNT} disponibles, ${PHASE3_OPTION_COUNT} sous option`,
        `${PHASE3_COUNT} villas · ${PHASE3_AVAILABLE_COUNT} available, ${PHASE3_OPTION_COUNT} under option`
      ),
    },
  ];

  return (
    <div className="mt-10 grid gap-9 rounded-[14px] bg-bay-lagoon p-7 text-bay-sand sm:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:p-14">
      <div>
        <h3 className="bay-display text-[clamp(2rem,3vw,3rem)]">
          {t(`${ESTATE_VILLA_COUNT} villas en trois phases`, `${ESTATE_VILLA_COUNT} villas across three phases`)}
        </h3>
        <dl className="mt-5 border-t border-bay-sand/20">
          {phases.map(({ label, detail }) => (
            <div key={label} className="border-b border-bay-sand/20 py-3">
              <dt className="bay-coord text-bay-coral">{label}</dt>
              <dd className="mt-1 text-sm text-bay-sand/85">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <div>
          <p className="bay-eyebrow text-bay-coral">{t("L'espace communautaire", "The community space")}</p>
          <h3 className="mt-3 font-heading text-[clamp(1.5rem,2.4vw,2.15rem)] font-light leading-[1.15] tracking-[-0.01em]">
            {t("Des espaces réservés aux résidents", "Shared spaces for residents")}
          </h3>
          <p className="bay-lead mt-4 max-w-[62ch] text-bay-sand/75">
            {t(
              "Le padel, la pétanque, le salon extérieur et le barbecue sont à la disposition des résidents et de leurs invités.",
              "Residents and their guests have access to the padel and pétanque courts, outdoor lounge and barbecue."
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
