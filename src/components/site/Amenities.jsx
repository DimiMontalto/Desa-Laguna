import {
  Car,
  Droplets,
  Flame,
  KeyRound,
  Package,
  ShieldCheck,
  Sparkles,
  Target,
  TreePalm,
  Users,
  Waves,
  Wifi,
} from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/images";
import SectionHead from "@/components/site/SectionHead";
import { useLang } from "@/lib/i18n";

export default function Amenities() {
  const { t } = useLang();

  const amenities = [
    {
      icon: Target,
      title: t("Padel & pétanque", "Padel & pétanque"),
      text: t(
        "Un court de padel et un terrain de pétanque, à l'ombre des palmiers.",
        "A padel court and a pétanque court, in the shade of the palms."
      ),
    },
    {
      icon: Flame,
      title: t("Barbecue communautaire", "Community barbecue"),
      text: t(
        "Une cuisine d'été et une grande table pour les repas partagés.",
        "A summer kitchen and a long table for shared meals."
      ),
    },
    {
      icon: TreePalm,
      title: t("Lounge sous l'arbre", "Lounge under the tree"),
      text: t(
        "Un salon extérieur ombragé, pensé pour les fins de journée.",
        "A shaded outdoor lounge, made for the end of the day."
      ),
    },
    {
      icon: Waves,
      title: t("Plage à pied", "Beach access on foot"),
      text: t(
        "Mushroom Bay et son sable clair, accessibles à pied.",
        "Mushroom Bay and its pale sand, a short walk away."
      ),
    },
    {
      icon: Wifi,
      title: "Starlink",
      text: t(
        "Haut débit dans chaque villa : télétravail et streaming sans coupure.",
        "High-speed internet in every villa: remote work and streaming without dropouts."
      ),
    },
    {
      icon: Droplets,
      title: t("Eau filtrée", "Filtered water"),
      text: t(
        "Un forage traité, une ressource fiable et saine toute l'année.",
        "A treated well, a reliable and safe supply all year round."
      ),
    },
    {
      icon: ShieldCheck,
      title: t("Sécurité 24/7", "24/7 security"),
      text: t(
        "Accès contrôlé et veille permanente sur le domaine.",
        "Controlled access and constant watch over the estate."
      ),
    },
    {
      icon: Car,
      title: t("Stationnement partagé", "Shared parking"),
      text: t(
        "Un espace de stationnement partagé est prévu au plan du domaine.",
        "The estate plan includes a shared parking area."
      ),
    },
    {
      icon: Package,
      title: t("Stockage propriétaire", "Owner storage"),
      text: t(
        "Un local sec et fermé pour vos affaires personnelles.",
        "A dry, locked room for your personal belongings."
      ),
    },
    {
      icon: KeyRound,
      title: t("Gestion locative", "Rental management"),
      text: t(
        "Accueil, ménage et revenus suivis par notre partenaire Stay.",
        "Welcome, housekeeping and income handled by our partner Stay."
      ),
    },
    {
      icon: Sparkles,
      title: t("Piscine & jardin", "Pool & garden"),
      text: t(
        "Entretien régulier inclus dans les charges du domaine.",
        "Regular upkeep included in the estate charges."
      ),
    },
    {
      icon: Users,
      title: t("Vie de communauté", "Community life"),
      text: t(
        "Des espaces strictement réservés aux résidents du domaine.",
        "Spaces strictly reserved for the estate's residents."
      ),
    },
  ];

  return (
    <section id="vie" className="scroll-mt-24 border-y border-border bg-card py-20 sm:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow={t("Le domaine", "The estate")}
          title={t("Une villa privée, une vie partagée.", "A private villa, a shared life.")}
          intro={t(
            "Les équipements du domaine sont strictement réservés aux résidents. C'est ce qui fait la différence entre une maison et une adresse.",
            "The estate's facilities are strictly reserved for residents. That is what separates a house from an address."
          )}
        />

        <div className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((item) => (
            <div key={item.title} className="border-t border-border pt-5">
              <item.icon className="h-4 w-4 text-primary" strokeWidth={1.4} />
              <p className="mt-4 text-[14.5px] font-medium">{item.title}</p>
              <p className="mt-2 text-[13px] leading-[1.65] text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-secondary">
            <Image
              src={IMG.lounge}
              alt={t(
                "Lounge communautaire ombragé à Desa Laguna",
                "Shaded community lounge at Desa Laguna"
              )}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-secondary">
            <Image
              src={IMG.pool}
              alt={t(
                "Deck de piscine privée d'une villa Desa Laguna",
                "Private pool deck of a Desa Laguna villa"
              )}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}