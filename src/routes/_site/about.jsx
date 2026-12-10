import { createFileRoute, Link } from "@tanstack/react-router";
import Partners from "@/components/site/Partners";
import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/about")({
  head: ({ match }) => pageHead("/about", match.search.lang),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useLang();
  const documents = [
    {
      title: t("Bail foncier et autorisations", "Land lease and authorisations"),
      text: t(
        "Demandez le projet d’acte, la durée effective du bail et les documents fonciers, permis et autorisations applicables à la villa.",
        "Request the draft agreement, the remaining lease term and the land documents, permits and authorisations applicable to the villa."
      ),
      hash: "propriete",
    },
    {
      title: t("Réservation et paiements", "Reservation and payments"),
      text: t(
        "Le processus présenté prévoit un compte séquestre chez le notaire désigné et des libérations selon l’échéancier contractuel. Faites confirmer le dépôt, les conditions d’annulation et les étapes de libération dans les documents de votre acquisition.",
        "The purchase process describes an escrow account held by the appointed notary, with funds released on the contractual schedule. Confirm the deposit, cancellation terms and release milestones in your purchase documents."
      ),
      hash: "prix",
    },
    {
      title: t("Construction et garanties", "Construction and warranties"),
      text: t(
        "Vérifiez le nom de la société contractante, le calendrier et les garanties dans le contrat de construction final.",
        "Check the contracting company’s name, the construction schedule and the warranties in the final building agreement."
      ),
      hash: "construction",
    },
  ];

  return (
    <>
      <section className="bg-bay-lagoon py-14 text-bay-sand sm:py-20">
        <div className="container-x">
          <p className="bay-eyebrow">Mushroom Bay · Nusa Lembongan</p>
          <h1 className="bay-display mt-4 text-[clamp(2.75rem,6vw,5rem)]">{t("À propos de Desa Laguna", "About Desa Laguna")}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-bay-sand/85">
            {t(
              "Un domaine de quinze villas réparties en trois phases. Retrouvez l’historique du projet et les documents à examiner avant une acquisition.",
              "An estate of fifteen villas across three phases. Review the project’s track record and the documents to request before making a purchase."
            )}
          </p>
        </div>
      </section>
      <section className="container-x py-14 sm:py-20">
        <h2 className="h2">{t("Votre dossier d’acquisition", "Your purchase documents")}</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {documents.map(({ title, text, hash }) => (
            <article key={hash} className="flex flex-col rounded-lg border border-border bg-card p-6">
              <h3 className="h3">{title}</h3>
              <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">{text}</p>
              <Link to="/faq" hash={hash} className="mt-5 w-fit text-sm font-medium text-primary underline underline-offset-4">
                {t("Consulter la FAQ", "Read the FAQ")}
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/reserver" search={{ type: "visite" }} className="bay-btn bay-btn--coral">{t("Réserver une visite", "Book a Visit")}</Link>
          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="bay-btn bay-btn--outline">{t("Nous contacter", "Contact Us")}</a>
        </div>
        <Link to="/brochure" className="mt-5 inline-block text-sm font-medium text-primary underline underline-offset-4">
          {t("Demander le dossier investisseur", "Request the investment brochure")}
        </Link>
      </section>
      <Partners />
    </>
  );
}
