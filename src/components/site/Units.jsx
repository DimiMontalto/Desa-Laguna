import { useState } from "react";
import VillaDetailDialog from "@/components/site/VillaDetailDialog";
import CollectionHeader from "@/components/site/collection/CollectionHeader";
import VillaCollectionRow from "@/components/site/collection/VillaCollectionRow";
import { useLang } from "@/lib/i18n";
import {
  PHASE3_VILLAS as VILLAS,
  VILLA_POSITIONS as POSITIONS,
  VILLA_BLURBS,
  villaName,
} from "@/lib/villas";

export default function Units() {
  const { t, isEn } = useLang();
  const [selected, setSelected] = useState(null);
  const firstAvailable = VILLAS.find((villa) => villa.status === "available")?.n;

  return (
    <section
      id="parcelles"
      className="scroll-mt-24 border-y border-border bg-background py-20 sm:py-28 lg:py-32"
    >
      <div className="container-x">
        <CollectionHeader />

        <div className="mt-12 h-px w-full bg-secondary sm:mt-16" />

        <div className="hidden grid-cols-12 gap-6 px-4 pb-3 pt-8 text-[9px] uppercase tracking-[0.2em] text-foreground/40 lg:grid">
          <span className="col-span-2" />
          <span className="col-span-4">{t("La villa", "The villa")}</span>
          <span className="col-span-2">{t("Ce que vous acquérez", "What you acquire")}</span>
          <span className="col-span-2">{t("Prix fixe", "Fixed price")}</span>
          <span className="col-span-2" />
        </div>

        <div className="divide-y divide-foreground/15">
          {VILLAS.map((villa, index) => (
            <VillaCollectionRow
              key={villa.n}
              villa={villa}
              index={index}
              featured={villa.n === firstAvailable}
              blurb={isEn ? VILLA_BLURBS[villa.n].en : VILLA_BLURBS[villa.n].fr}
              positionLabel={isEn ? POSITIONS[villa.position].en : POSITIONS[villa.position].fr}
              onSelect={() => setSelected(villa)}
            />
          ))}
        </div>

        <VillaDetailDialog
          villa={selected}
          positionLabel={
            selected ? (isEn ? POSITIONS[selected.position].en : POSITIONS[selected.position].fr) : ""
          }
          open={!!selected}
          onOpenChange={(value) => !value && setSelected(null)}
        />

        <p className="mt-8 max-w-3xl text-[11.5px] leading-[1.7] text-muted-foreground">
          <span className="font-heading text-[13px] italic text-foreground">
            {t("Prix et inclusions", "Price and inclusions")}
          </span>{" "}
          {t(
            "Le prix de 297 000 USD comprend la construction, le bail foncier, les honoraires d’architecte et la contribution aux espaces communs. Le mobilier et les frais d’acquisition, dont les frais de notaire, sont en supplément. Avec le pack mobilier indicatif de 20 000 USD, le total s’élève à 317 000 USD avant frais d’acquisition.",
            "The USD 297,000 price includes construction, the land lease, architect fees and a contribution to shared facilities. Furnishing and acquisition costs, including notary fees, are extra. With the indicative USD 20,000 furniture package, the total is USD 317,000 before acquisition costs."
          )}
        </p>
      </div>
    </section>
  );
}