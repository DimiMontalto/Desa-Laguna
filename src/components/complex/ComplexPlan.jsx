import { useState } from "react";
import { Link } from "@tanstack/react-router";
import SectionHead from "@/components/site/SectionHead";
import MasterPlanMap from "@/components/site/MasterPlanMap";
import PlanSidePanel from "@/components/complex/PlanSidePanel";
import VillaDetailDialog from "@/components/site/VillaDetailDialog";
import { useLang } from "@/lib/i18n";
import { PHASE3_VILLAS, VILLA_POSITIONS } from "@/lib/villas";

export default function ComplexPlan() {
  const { t, isEn } = useLang();
  const [active, setActive] = useState("all");
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);

  const villa = PHASE3_VILLAS.find((item) => item.n === selected) || null;
  const hoveredVilla = PHASE3_VILLAS.find((item) => item.n === hovered) || null;
  const hoveredPosition = hoveredVilla
    ? isEn
      ? VILLA_POSITIONS[hoveredVilla.position].en
      : VILLA_POSITIONS[hoveredVilla.position].fr
    : "";

  const filters = [
    { key: "all", label: t("Tout le domaine", "The whole estate") },
    { key: "p1", label: t("Phase 1 · livrée", "Phase 1 · delivered") },
    { key: "open", label: t("Villas 11–15", "Villas 11–15") },
  ];

  return (
    <section className="border-t border-border py-16 sm:py-20">
      <div className="container-x">
        <SectionHead
          eyebrow={t("Le plan du domaine", "The estate plan")}
          title={t("Quinze villas. Une seule adresse.", "Fifteen villas. One address.")}
          intro={t(
            "Les quinze parcelles, les deux accès plage et le cœur du domaine, du padel au lounge. Survolez une villa de la phase 3 pour la découvrir, cliquez pour ouvrir son dossier.",
            "The fifteen plots, the two beach accesses and the heart of the estate, from the padel court to the lounge. Hover a phase 3 villa to discover it, click to open its file."
          )}
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] lg:items-stretch">
          <div className="rounded-[14px] border border-border bg-card p-3 sm:p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => {
                    setActive(filter.key);
                    setHovered(null);
                  }}
                  aria-pressed={active === filter.key}
                  className={`rounded-full border px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    active === filter.key
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <MasterPlanMap
              active={active}
              t={t}
              selected={selected}
              hovered={hovered}
              onHover={setHovered}
              onSelect={setSelected}
            />
          </div>

          <PlanSidePanel villa={hoveredVilla} positionLabel={hoveredPosition} />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <p className="max-w-2xl text-[11.5px] leading-[1.7] text-muted-foreground">
            {t(
              "Plan indicatif, non contractuel : les surfaces, limites et numéros définitifs figurent dans l'acte notarié de chaque villa.",
              "Indicative, non-binding plan: final areas, boundaries and villa numbers are set out in each villa's notarial deed."
            )}
          </p>
          <Link
            to="/villas"
            hash="parcelles"
            className="text-[11px] uppercase tracking-[0.16em] text-foreground underline-offset-4 hover:underline"
          >
            {t("Voir les villas disponibles", "See the available villas")}
          </Link>
        </div>

        <VillaDetailDialog
          villa={villa}
          positionLabel={
            villa
              ? isEn
                ? VILLA_POSITIONS[villa.position].en
                : VILLA_POSITIONS[villa.position].fr
              : ""
          }
          open={!!villa}
          onOpenChange={(value) => !value && setSelected(null)}
        />
      </div>
    </section>
  );
}