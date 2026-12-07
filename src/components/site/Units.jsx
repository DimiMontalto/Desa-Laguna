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
            {t("Un prix, tout compris.", "One price, all included.")}
          </span>{" "}
          {t(
            "Prix fixe USD 297 000 tout compris : construction, bail foncier jusqu'en août 2067, architecte et contribution aux espaces communs. Frais de notaire et d'acquisition non inclus. L'attribution d'une villa se fait à la signature du contrat de réservation.",
            "Fixed price USD 297,000 all inclusive: construction, land lease through August 2067, architect and contribution to shared facilities. Notary and acquisition fees not included. A villa is allocated on signature of the reservation agreement."
          )}
        </p>
      </div>
    </section>
  );
}