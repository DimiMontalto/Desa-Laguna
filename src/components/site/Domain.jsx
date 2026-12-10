import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/images";
import SectionHead from "@/components/site/SectionHead";
import { useLang } from "@/lib/i18n";
import { ESTATE_VILLA_COUNT } from "@/lib/villas";

export default function Domain() {
  const { t } = useLang();

  const facts = [
    { label: t("Plage", "Beach"), value: t("À pied", "On foot") },
    { label: "Bali", value: "30 min" },
    { label: t("Villas, trois phases", "Villas, three phases"), value: ESTATE_VILLA_COUNT },
    { label: t("Échéance indicative du bail", "Proposed leasehold expiry"), value: "2067" },
  ];

  return (
    <section id="domaine" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16">
          <div>
            <SectionHead
              eyebrow={t("Le domaine", "The estate")}
              title={t(
                "Une presqu'île privée, à trente minutes de Bali.",
                "A private peninsula, thirty minutes from Bali."
              )}
            />
            <div className="mt-7 space-y-5 text-[15.5px] leading-[1.75] text-muted-foreground">
              <p>
                {t(
                  "À Mushroom Bay, Desa Laguna réunit ce que Nusa Lembongan a de plus rare : une plage de sable clair, une eau turquoise et un domaine clos, à quelques pas des restaurants et des départs de plongée.",
                  "In Mushroom Bay, Desa Laguna brings together what Nusa Lembongan has that is rarest: a pale-sand beach, turquoise water and a gated estate, a few steps from restaurants and dive departures."
                )}
              </p>
              <p>
                {t(
                  "L'eau est filtrée, Starlink alimente chaque villa, la sécurité veille 24 h/24. Assez proche de Bali pour y être en trente minutes, assez loin pour n'entendre que la houle.",
                  "Water is filtered, Starlink feeds every villa, security watches around the clock. Close enough to Bali to be there in thirty minutes, far enough to hear only the swell."
                )}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <p className="num text-[26px] leading-none">{fact.value}</p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-secondary">
              <Image
                src={IMG.bay}
                alt={t(
                  "Vue aérienne de Mushroom Bay à Nusa Lembongan",
                  "Aerial view of Mushroom Bay in Nusa Lembongan"
                )}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden w-44 overflow-hidden rounded-[10px] border-4 border-background sm:block">
              <Image
                src={IMG.materials}
                alt={t(
                  "Détail des matériaux : plâtre, teck et rotin",
                  "Material detail: plaster, teak and rattan"
                )}
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}