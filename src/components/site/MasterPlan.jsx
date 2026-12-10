import { useState } from "react";
import SectionHead from "@/components/site/SectionHead";
import Phase3Plan from "@/components/site/Phase3Plan";
import VillaDetailDialog from "@/components/site/VillaDetailDialog";
import { useLang } from "@/lib/i18n";
import { PHASE3_AVAILABLE_COUNT, PHASE3_COUNT, PHASE3_OPTION_COUNT, PHASE3_VILLAS, VILLA_POSITIONS } from "@/lib/villas";

export default function MasterPlan() {
  const { t, isEn } = useLang();
  const [selected, setSelected] = useState(null);
  const villa = PHASE3_VILLAS.find((item) => item.n === selected) || null;

  const community = [
    {
      title: t("Padel", "Padel"),
      text: t(
        "Un court aux normes, à l'ombre des palmiers, réservé aux résidents. Parties le matin, tournois le samedi.",
        "A full-size court in the shade of the palms, reserved for residents. Morning games, Saturday tournaments."
      ),
    },
    {
      title: t("Pétanque", "Pétanque"),
      text: t(
        "Un terrain pour les fins de journée, entre voisins, à deux pas du lounge.",
        "One court for the end of the day, between neighbours, steps from the lounge."
      ),
    },
    {
      title: t("Lounge & barbecue", "Lounge & barbecue"),
      text: t(
        "La grande table du domaine : repas partagés, anniversaires et dîners improvisés, à l'ombre de l'arbre.",
        "The estate's long table: shared meals, birthdays and improvised dinners, in the shade of the tree."
      ),
    },
  ];

  return (
    <section id="plan" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow={t("Le plan de la phase 3", "The phase 3 plan")}
          title={t("Cinq villas, cinq parcelles.", "Five villas, five plots.")}
          intro={t(
            "Drift, Pearl, Azure, Breeze et Wave : les cinq dernières villas du domaine, numérotées de 11 à 15. Cliquez sur une villa du plan pour afficher son nom, son prix et sa disponibilité.",
            "Drift, Pearl, Azure, Breeze and Wave: the estate's last five villas, numbered 11 to 15. Click a villa on the plan to see its name, price and availability."
          )}
        />

        <div className="mt-10 rounded-[14px] border border-border bg-background p-3 sm:p-5">
          <Phase3Plan t={t} selected={selected} onSelect={setSelected} />
          <p className="mt-3 px-1 text-center text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
            {t("Cliquez sur une villa du plan", "Click a villa on the plan")}
          </p>
        </div>

        <VillaDetailDialog
          villa={villa}
          positionLabel={
            villa ? (isEn ? VILLA_POSITIONS[villa.position].en : VILLA_POSITIONS[villa.position].fr) : ""
          }
          open={!!villa}
          onOpenChange={(value) => !value && setSelected(null)}
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {community.map((item) => (
            <article key={item.title} className="rounded-[10px] border border-border bg-card p-6">
              <h3 className="h3 text-[20px]">{item.title}</h3>
              <p className="mt-3 text-[13px] leading-[1.65] text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6">
          <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            {t(
              `${PHASE3_COUNT} villas · ${PHASE3_AVAILABLE_COUNT} disponibles · ${PHASE3_OPTION_COUNT} sous option`,
              `${PHASE3_COUNT} villas · ${PHASE3_AVAILABLE_COUNT} available · ${PHASE3_OPTION_COUNT} under option`
            )}
          </span>
          <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            {t("2 accès plage", "2 beach access points")}
          </span>
        </div>

        <p className="mt-5 max-w-3xl text-[11.5px] leading-[1.7] text-muted-foreground">
          {t(
            "Plan indicatif, non contractuel : les surfaces, limites et numéros définitifs figurent dans l'acte notarié de chaque villa.",
            "Indicative, non-binding plan: final areas, boundaries and villa numbers are set out in each villa's notarial deed."
          )}
        </p>
      </div>
    </section>
  );
}
