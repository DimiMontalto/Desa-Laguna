import { createFileRoute } from "@tanstack/react-router";
import { CONTACT } from "@/lib/images";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/privacy")({
  head: ({ match }) => pageHead("/privacy", match.search.lang),
  component: PrivacyPage,
});

function PrivacyPage() {
  const { t } = useLang();

  return (
    <article className="container-x py-14 sm:py-20">
      <div className="max-w-2xl space-y-8">
        <h1 className="h2">{t("Confidentialité et préférences", "Privacy and preferences")}</h1>
        <section>
          <h2 className="h3">{t("Demandes de dossier et de visite", "Brochure and viewing requests")}</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {t(
              "Les informations que vous indiquez dans les formulaires sont enregistrées pour que l’équipe Desa Laguna puisse répondre à votre demande. La demande de dossier enregistre aussi votre langue, votre type de projet et les paramètres de campagne présents dans le lien, le cas échéant.",
              "The details you enter in our forms are stored so the Desa Laguna team can respond to your enquiry. Brochure requests also record your language, the option you selected and any supported campaign parameters included in the link."
            )}
          </p>
        </section>
        <section>
          <h2 className="h3">{t("Mesure d’audience et publicité", "Audience and advertising measurement")}</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {t(
              "Lorsque ces services sont activés, vous pouvez choisir séparément de permettre la mesure d’audience ou la mesure publicitaire. Le bouton Préférences de suivi, en bas de page, permet de modifier ce choix.",
              "When measurement services are enabled, you can opt in separately to analytics and advertising measurement. Use Tracking preferences in the footer to change your choices."
            )}
          </p>
        </section>
        <section>
          <h2 className="h3">{t("Contacter l’équipe", "Contact the team")}</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {t("Pour toute question sur vos données, écrivez à l’équipe Desa Laguna.", "For questions about your data, contact the Desa Laguna team.")}
          </p>
          <a className="mt-2 inline-block text-primary underline underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </section>
      </div>
    </article>
  );
}
