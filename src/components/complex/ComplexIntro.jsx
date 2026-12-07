import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export default function ComplexIntro() {
  const { t } = useLang();

  return (
    <section className="py-14 sm:py-20">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow">{t("Le complexe", "The complex")}</p>
            <h1 className="h2 mt-4 max-w-xl">
              {t("Les espaces partagés du domaine.", "The estate's shared spaces.")}
            </h1>
            <p className="mt-5 max-w-xl text-[15.5px] leading-[1.75] text-muted-foreground">
              {t(
                "Au centre de Desa Laguna, entre la plage et le jardin, un club de quartier à ciel ouvert : un court de padel, un terrain de pétanque, un jardin planté et la grande table du lounge. Ces espaces ne sont pas ouverts au public : ils sont strictement réservés aux résidents du domaine.",
                "At the heart of Desa Laguna, between the beach and the garden, an open-air neighbourhood club: a padel court, a pétanque court, a planted garden and the long table of the lounge. These spaces are not open to the public: they are strictly reserved for the estate's residents."
              )}
            </p>

            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-primary/25 bg-card px-4 py-2">
              <ShieldCheck className="h-4 w-4 text-primary" strokeWidth={1.4} />
              <span className="text-[10.5px] uppercase tracking-[0.18em]">
                {t("Accès réservé aux résidents", "Residents only")}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                to="/reserver"
                search={{ type: "visite" }}
                className="inline-flex h-11 items-center rounded-[3px] bg-primary px-6 text-[11px] font-medium uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-foreground"
              >
                {t("Visiter le complexe", "Visit the complex")}
              </Link>
              <Link to="/villas" hash="plan" className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground hover:text-foreground">
                {t("Voir le plan du domaine", "See the estate plan")}
              </Link>
            </div>
          </div>

          <div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-secondary">
              <Image
                src={IMG.lounge}
                alt={t(
                  "Lounge et grande table du complexe Desa Laguna",
                  "Lounge and long table of the Desa Laguna complex"
                )}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              {t("Le lounge, à l'ombre de l'arbre", "The lounge, in the shade of the tree")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}