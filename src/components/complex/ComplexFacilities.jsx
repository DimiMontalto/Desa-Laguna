import { Car, Disc, Flame, Leaf, Target, Waves } from "lucide-react";
import SectionHead from "@/components/site/SectionHead";
import { useLang } from "@/lib/i18n";

export default function ComplexFacilities() {
  const { t } = useLang();

  const facilities = [
    {
      icon: Target,
      title: t("Court de padel", "Padel court"),
      text: t(
        "Un court aux normes, éclairé le soir, à l'ombre des palmiers. Créneaux d'une heure, réservés aux résidents.",
        "A full-size court, lit in the evening, in the shade of the palms. One-hour slots, reserved for residents."
      ),
      meta: t("1 court · 7 h – 22 h", "1 court · 7am – 10pm"),
    },
    {
      icon: Disc,
      title: t("Terrain de pétanque", "Pétanque court"),
      text: t(
        "Un terrain en terre stabilisée entre le lounge et le jardin. Parties improvisées en fin de journée, tournoi du domaine le samedi.",
        "A stabilised-earth court between the lounge and the garden. Improvised games at the end of the day, estate tournament on Saturdays."
      ),
      meta: t("1 terrain · accès libre", "1 court · open access"),
    },
    {
      icon: Leaf,
      title: t("Jardin & loisirs", "Garden & leisure"),
      text: t(
        "Un jardin planté de palmiers et de frangipaniers : transats, coins d'ombre pour lire, douche extérieure au retour de la plage.",
        "A garden planted with palms and frangipanis: sun loungers, shaded corners for reading, an outdoor shower back from the beach."
      ),
      meta: t("Jardin partagé", "Shared garden"),
    },
    {
      icon: Flame,
      title: t("Lounge & barbecue", "Lounge & barbecue"),
      text: t(
        "La grande table du domaine, une cuisine d'été et un salon extérieur. Pour les repas partagés, les anniversaires et les dîners improvisés.",
        "The estate's long table, a summer kitchen and an outdoor lounge. For shared meals, birthdays and improvised dinners."
      ),
      meta: t("Réservation à la loge", "Bookable at the gatehouse"),
    },
    {
      icon: Car,
      title: t("Parking privé", "Private parking"),
      text: t(
        "Quatre places à l'entrée du domaine, réservées aux résidents. L'accès voiture s'arrête là : le reste se fait à pied.",
        "Four spaces at the entrance to the estate, reserved for residents. Car access stops there: the rest is on foot."
      ),
      meta: t("4 places · portail contrôlé", "4 spaces · gated access"),
    },
    {
      icon: Waves,
      title: t("Deux accès plage", "Two beach accesses"),
      text: t(
        "Deux passages privés vers Mushroom Bay, à une minute à pied des villas. Douches extérieures et rangement de matériel de plongée.",
        "Two private passages to Mushroom Bay, one minute on foot from the villas. Outdoor showers and dive-gear storage."
      ),
      meta: t("1 minute à pied de la plage", "1 minute on foot from the beach"),
    },
  ];

  return (
    <section className="border-y border-border bg-card py-20 sm:py-24">
      <div className="container-x">
        <SectionHead
          eyebrow={t("Les équipements", "The facilities")}
          title={t("Six espaces, une seule règle : on y entre sur invitation.", "Six spaces, one rule: you enter by invitation.")}
          intro={t(
            "Chaque équipement est entretenu par l'équipe du domaine et réservé aux résidents. Aucun accès public, aucune location à la journée.",
            "Every facility is maintained by the estate team and reserved for residents. No public access, no day rentals."
          )}
        />

        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((item) => (
            <article key={item.title} className="border-t border-border pt-5">
              <item.icon className="h-4 w-4 text-primary" strokeWidth={1.4} />
              <h3 className="mt-4 text-[15px] font-medium">{item.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.65] text-muted-foreground">{item.text}</p>
              <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{item.meta}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}