import { useState } from "react";
import { Image } from "@/components/ui/image";
import SectionHead from "@/components/site/SectionHead";
import { IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export default function VillaPlans() {
  const { t } = useLang();
  const [level, setLevel] = useState("ground");

  const levels = {
    ground: {
      label: t("Rez-de-chaussée", "Ground floor"),
      src: IMG.planGround,
      alt: t(
        "Plan du rez-de-chaussée : séjour, salle à manger, cuisine, terrasse et piscine",
        "Ground floor plan: living room, dining room, kitchen, deck and pool"
      ),
      rooms: t(
        "Séjour et salle à manger ouverts sur la terrasse et la piscine privée, cuisine en L, cellier, WC invités et escalier.",
        "Open living and dining room facing the deck and private pool, L-shaped kitchen, storage, guest WC and stairs."
      ),
    },
    upper: {
      label: t("Étage", "Upper floor"),
      src: IMG.planUpper,
      alt: t(
        "Plan de l'étage : deux chambres en suite avec balcon",
        "Upper floor plan: two en-suite bedrooms with balconies"
      ),
      rooms: t(
        "Deux chambres en suite, chacune avec sa salle de bain et son balcon privatif, reliées par un palier.",
        "Two en-suite bedrooms, each with its own bathroom and private balcony, joined by a landing."
      ),
    },
  };

  const current = levels[level];

  return (
    <section className="border-t border-border py-16 sm:py-20">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHead
            eyebrow={t("Les plans", "The plans")}
            title={t("La villa, niveau par niveau.", "The villa, level by level.")}
            intro={t(
              "Deux chambres en suite à l'étage, un rez-de-chaussée ouvert sur la piscine : la villa se lit d'un seul regard.",
              "Two en-suite bedrooms upstairs, a ground floor opening onto the pool: the villa reads at a glance."
            )}
          />

          <div
            className="flex shrink-0 items-center gap-0.5 self-start rounded-full border border-border p-0.5 sm:self-auto"
            role="group"
            aria-label={t("Niveau affiché", "Displayed level")}
          >
            {Object.entries(levels).map(([key, value]) => (
              <button
                key={key}
                type="button"
                onClick={() => setLevel(key)}
                aria-pressed={level === key}
                className={`h-9 rounded-full px-4 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  level === key ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {value.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 mix-blend-multiply">
          <Image src={current.src} fittingType="fit" alt={current.alt} className="h-auto w-full" />
        </div>

        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <p className="max-w-2xl text-[13px] leading-[1.7] text-muted-foreground">{current.rooms}</p>
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            {t("Plans indicatifs, non contractuels", "Indicative plans, non-binding")}
          </p>
        </div>
      </div>
    </section>
  );
}