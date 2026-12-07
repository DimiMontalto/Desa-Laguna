import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SectionHead from "@/components/site/SectionHead";
import { useLang } from "@/lib/i18n";

export default function Faq() {
  const { t } = useLang();

  const faqs = [
    {
      q: t("Que comprend l'investissement de USD 297 000 ?", "What does the USD 297,000 investment include?"),
      a: t(
        "La construction (235 000 USD), le bail foncier (35 000 USD), les honoraires d'architecte (7 000 USD) et la contribution aux espaces communs (20 000 USD). Les frais de notaire et d'acquisition ne sont pas inclus.",
        "Construction (USD 235,000), the land lease (USD 35,000), architect fees (USD 7,000) and the contribution to shared facilities (USD 20,000). Notary and acquisition fees are not included."
      ),
    },
    {
      q: t("La villa est-elle livrée meublée ?", "Is the villa delivered furnished?"),
      a: t(
        "Elle est disponible en base-build ou en turnkey. Le package intérieur de notre partenaire Mary Kay démarre à 20 000 USD et se cale sur votre style et vos besoins de location.",
        "It is available base-build or turnkey. Our partner Mary Kay's interior package starts at USD 20,000 and follows your style and rental needs."
      ),
    },
    {
      q: t("Puis-je louer ma villa ?", "Can I rent out my villa?"),
      a: t(
        "Oui, en courte comme en longue durée. Notre partenaire Stay prend en charge la commercialisation, l'accueil, le ménage et le reporting pour une commission de 15 %.",
        "Yes, for short or long stays. Our partner Stay handles marketing, guest welcome, housekeeping and reporting for a 15% commission."
      ),
    },
    {
      q: t(
        "Qui peut utiliser les équipements du domaine ?",
        "Who can use the estate's facilities?"
      ),
      a: t(
        "Le lounge, le barbecue, le padel et la pétanque sont strictement réservés aux résidents du domaine, badge nominatif à l'appui. L'accès est contrôlé et les espaces communs sont entretenus par le domaine.",
        "The lounge, barbecue, padel and pétanque are strictly reserved for the estate's residents, with a named badge. Access is controlled and the shared spaces are maintained by the estate."
      ),
    },
    {
      q: t("Quelle est la durée du bail ?", "How long is the lease?"),
      a: t(
        "Le leasehold est sécurisé jusqu'en août 2067. Les droits, obligations et conditions de revente sont encadrés par un acte notarié et le droit indonésien applicable.",
        "The leasehold is secured until August 2067. Rights, obligations and resale conditions are set out in a notarial deed under applicable Indonesian law."
      ),
    },
    {
      q: t("Quand la villa est-elle livrée ?", "When is the villa delivered?"),
      a: t(
        "Comptez dix-huit mois à partir du démarrage du chantier, découpés en six jalons contrôlés. Les paiements suivent l'avancement réel des travaux.",
        "Allow eighteen months from the start of construction, split into six inspected milestones. Payments follow the real progress of the works."
      ),
    },
    {
      q: t("Puis-je séjourner pendant la construction ?", "Can I stay during construction?"),
      a: t(
        "Oui. 8 jours de séjour vous sont offerts dans une villa du domaine pendant la construction, à prendre en une ou deux fois, selon disponibilité.",
        "Yes. 8 days are offered in an estate villa during construction, taken in one or two stays, subject to availability."
      ),
    },
  ];

  return (
    <section id="faq" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <SectionHead
          eyebrow={t("Questions fréquentes", "Frequently asked")}
          title={t(
            "Tout ce qu'on nous demande avant de réserver.",
            "Everything people ask us before booking."
          )}
          intro={t(
            "Une question qui n'est pas ici ? Écrivez-nous : nous répondons sous 24 heures, en français ou en anglais.",
            "A question that is not here? Write to us: we answer within 24 hours, in French or English."
          )}
        />

        <Accordion type="single" collapsible className="border-t border-border">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.q} value={`item-${index}`} className="border-b border-border">
              <AccordionTrigger className="py-5 text-left text-[14.5px] font-normal hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 pr-8 text-[13.5px] leading-[1.75] text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}