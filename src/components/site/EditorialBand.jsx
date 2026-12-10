import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { CONTACT, IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";

export default function EditorialBand() {
  const { t } = useLang();

  return (
    <section className="bg-primary py-20 text-primary-foreground sm:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-primary-foreground/55">
              {t("L'art de vivre", "The art of living")}
            </p>
            <h2 className="h2 mt-5 max-w-xl text-primary-foreground">
              {t(
                "Quinze villas entre la plage et le jardin. Le reste, c'est le silence.",
                "Fifteen villas between the beach and the garden. The rest is silence."
              )}
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-primary-foreground/70">
              {t(
                "Desa Laguna est un domaine privé près de Mushroom Bay. Les villas disposent chacune d’une piscine, et les résidents se retrouvent autour du court de padel, du terrain de pétanque et de la grande table du lounge.",
                "Desa Laguna is a private estate near Mushroom Bay. Each villa has a private pool, and residents share the padel court, pétanque court and the lounge’s long table."
              )}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href={CONTACT.whatsappCall}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-3 rounded-[3px] bg-background px-7 text-[11px] font-medium uppercase tracking-[0.16em] text-foreground transition-colors hover:bg-secondary"
              >
                {t("Réserver un appel", "Book a call")}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
              <Link
                to="/villas"
                hash="parcelles"
                className="text-[11px] uppercase tracking-[0.16em] text-primary-foreground/70 underline-offset-4 transition-colors hover:text-primary-foreground hover:underline"
              >
                {t("Voir les villas disponibles", "See the available villas")}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <figure>
              <div className="relative aspect-[3/4] overflow-hidden rounded-[10px] bg-primary-foreground/10">
                <Image
                  src={IMG.bay}
                  alt={t("Mushroom Bay vue depuis le domaine", "Mushroom Bay seen from the estate")}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[10px] uppercase tracking-[0.18em] text-primary-foreground/50">
                {t("Mushroom Bay, accessible à pied", "Mushroom Bay, within walking distance")}
              </figcaption>
            </figure>
            <figure className="mt-8">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[10px] bg-primary-foreground/10">
                <Image
                  src={IMG.lounge}
                  alt={t("Le lounge partagé du domaine", "The estate's shared lounge")}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[10px] uppercase tracking-[0.18em] text-primary-foreground/50">
                {t("Le lounge, à l'ombre de l'arbre", "The lounge, in the shade of the tree")}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}