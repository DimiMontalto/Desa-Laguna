import { useLang } from "@/lib/i18n";

export default function CollectionHeader() {
  const { t } = useLang();

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
      <div className="lg:col-span-8">
        <p className="eyebrow">{t("Phase 3 · Dernières villas", "Phase 3 · The final villas")}</p>
        <h2 className="mt-5 font-heading text-[clamp(2.5rem,6vw,5.5rem)] font-light leading-[1.02] tracking-[-0.025em] text-foreground">
          {t("Cinq villas. Une seule occasion", "Five villas. One chance")}
          <span className="text-secondary">.</span>
        </h2>
      </div>

      <p className="max-w-[34rem] text-[16px] leading-[1.7] text-muted-foreground lg:col-span-4 lg:pb-2">
        {t(
          "Les cinq dernières parcelles du domaine, au prix unique de 297 000 USD. Chacune porte un nom, une vue, une place précise sur Nusa Lembongan, et aucune ne sera rééditée.",
          "The last five plots of the estate, at one fixed price of USD 297,000. Each has its own name, its own view, its own place on Nusa Lembongan, and none will be offered again."
        )}
      </p>
    </div>
  );
}