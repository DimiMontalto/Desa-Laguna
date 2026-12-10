import { BUILD_DURATION_MONTHS } from "./paymentSchedule.js";
import { computeModel, DEFAULT_INPUTS, OCCUPANCY_SCENARIOS, pct, usd } from "./roi.js";
import {
  COMPLIMENTARY_STAY,
  PHASE1_INITIAL_OCCUPANCY,
  PHASE1_RENTAL_VILLA_COUNT,
  PHASE3_BUILD_START,
  RENTAL_MANAGEMENT_TERMS,
} from "./villas.js";

const rentalYields = OCCUPANCY_SCENARIOS.map(({ occupancy, fr, en }) => {
  const { net, roi } = computeModel({ ...DEFAULT_INPUTS, occupancy, years: 0 });
  return {
    occupancy,
    valueFr: usd(net, false),
    valueEn: usd(net, true),
    labelFr: `${fr} · rendement indicatif de ${pct(roi, false)}`,
    labelEn: `${en} · indicative yield of ${pct(roi, true)}`,
  };
});

export const FAQ_SECTIONS = [
  {
    id: "about",
    titleFr: "Le projet",
    titleEn: "About Desa Laguna",
    items: [
      {
        qFr: "Qu'est-ce que Desa Laguna ?",
        qEn: "What is Desa Laguna?",
        aFr: "Desa Laguna est un domaine privé de villas près de Mushroom Bay, à Nusa Lembongan. Les villas disposent d’une piscine privée et les résidents partagent des équipements de loisirs.",
        aEn: "Desa Laguna is a private villa estate near Mushroom Bay, Nusa Lembongan. Each villa has a private pool and residents share recreational facilities.",
      },
      {
        qFr: "Où se situe Desa Laguna ?",
        qEn: "Where is Desa Laguna located?",
        aFr: "Le domaine se trouve à Nusa Lembongan, près de Mushroom Bay, avec un accès facile aux plages, aux restaurants et aux attractions locales.",
        aEn: "The development is located in Nusa Lembongan, near Mushroom Bay, with convenient access to beaches, restaurants and local attractions.",
      },
      {
        qFr: "Qui porte le projet ?",
        qEn: "Who is behind the development?",
        aFr: "L'équipe de développement réunit 25 ans d'expérience en Indonésie, avec 15 chantiers réalisés à Nusa Lembongan et 32 chantiers à Bali.",
        aEn: "The development team brings together 25 years of experience in Indonesia, with experience across 15 construction projects in Nusa Lembongan and 32 construction projects in Bali.",
      },
      {
        qFr: "Le promoteur a-t-il déjà livré d'autres villas ?",
        qEn: "Has the developer already completed other villas?",
        aFr: "Oui. Les six premières villas Desa Laguna ont été terminées, livrées et vendues. L'exploitation locative a démarré en octobre 2026.",
        aEn: "Yes. The first six Desa Laguna villas have been completed, delivered and sold. Rental operations began in October 2026.",
      },
      {
        qFr: "Puis-je visiter les villas existantes avant d'acheter ?",
        qEn: "Can I visit the existing villas before purchasing?",
        aFr: "Oui, des visites privées peuvent être organisées selon les disponibilités et les réservations en cours.",
        aEn: "Yes, private visits can be arranged subject to availability and existing guest reservations.",
      },
      {
        qFr: "Qu'est-ce qui distingue Desa Laguna des autres projets de villas ?",
        qEn: "What makes Desa Laguna different from other villa developments?",
        aFr: "Desa Laguna réunit une expertise locale de la construction, des villas privées, des équipements de loisirs, une gestion immobilière professionnelle et la souplesse d'un usage personnel ou locatif.",
        aEn: "Desa Laguna combines local development expertise, private villas, recreational facilities, professional property management and the flexibility of personal use and rental income.",
      },
    ],
  },
  {
    id: "propriete",
    titleFr: "Propriété et cadre juridique",
    titleEn: "Ownership & legal structure",
    items: [
      {
        qFr: "Quel type de propriété est acheté ?",
        qEn: "What type of ownership am I purchasing?",
        aFr: "L'acquisition est structurée en leasehold de long terme : un droit contractuel d'usage du bien pour la durée du bail convenue.",
        aEn: "The acquisition is structured under a long-term leasehold arrangement, providing contractual rights to use the property for the agreed lease period.",
      },
      {
        qFr: "Un étranger peut-il acquérir une villa à Desa Laguna ?",
        qEn: "Can foreigners acquire a villa at Desa Laguna?",
        aFr: "Le projet est conçu pour accueillir des acquéreurs internationaux via une structure leasehold, sous réserve de la réglementation indonésienne applicable et de la situation juridique de chacun.",
        aEn: "The project is designed to accommodate international buyers through a leasehold structure, subject to applicable Indonesian regulations and individual legal circumstances.",
      },
      {
        qFr: "Quelle est la durée du leasehold ?",
        qEn: "How long is the leasehold period?",
        aFr: "La documentation actuelle du projet indique un bail jusqu'en août 2067, à confirmer dans l'acte notarié définitif.",
        aEn: "The current project documentation indicates a leasehold period extending until August 2067, subject to confirmation in the final notarised agreement.",
      },
      {
        qFr: "Le leasehold peut-il être prolongé ?",
        qEn: "Can the leasehold be extended?",
        aFr: "Les possibilités de prolongation dépendent du contrat de bail foncier et des conditions convenues avec le propriétaire du terrain. Les modalités applicables sont présentées lors de l'acquisition.",
        aEn: "Potential extension options depend on the land lease agreement and the conditions agreed with the landowner. The applicable terms will be disclosed during the acquisition process.",
      },
      {
        qFr: "Dois-je créer une société indonésienne ?",
        qEn: "Do I need to establish an Indonesian company?",
        aFr: "Cela dépend de votre structure d'acquisition, de l'usage envisagé et de votre situation personnelle. Un conseil juridique et fiscal indépendant est recommandé avant toute décision.",
        aEn: "This depends on your acquisition structure, intended use and individual circumstances. Independent legal and tax advice is recommended before proceeding.",
      },
      {
        qFr: "L'acquisition passe-t-elle par un notaire ?",
        qEn: "Is the acquisition registered with a notary?",
        aFr: "Oui, le processus est coordonné par un notaire indonésien, qui prépare et formalise les documents contractuels.",
        aEn: "The acquisition process is coordinated through an Indonesian notary, who prepares and formalises the relevant contractual documentation.",
      },
      {
        qFr: "Puis-je désigner mon propre avocat ?",
        qEn: "Can I appoint my own lawyer or legal advisor?",
        aFr: "Oui. Les acquéreurs sont encouragés à obtenir un avis juridique indépendant et à examiner tous les documents avant de signer.",
        aEn: "Yes. Buyers are encouraged to obtain independent legal advice and review all relevant documentation before signing.",
      },
      {
        qFr: "Que devient mon bien à la fin du leasehold ?",
        qEn: "What happens to my property at the end of the leasehold?",
        aFr: "Les droits et obligations à l'échéance du bail, y compris les clauses de prolongation, sont définis par le contrat de bail signé.",
        aEn: "The rights and obligations at the end of the leasehold period, including any extension provisions, are governed by the signed lease agreement.",
      },
      {
        qFr: "Puis-je transmettre ma villa à mes enfants ?",
        qEn: "Can I transfer my villa to my children or beneficiaries?",
        aFr: "Les modalités de transfert et de succession dépendent du contrat de leasehold et du droit indonésien applicable.",
        aEn: "Transfer and inheritance arrangements are subject to the leasehold agreement and applicable Indonesian laws.",
      },
      {
        qFr: "Deux personnes ou plus peuvent-elles acheter ensemble ?",
        qEn: "Can two or more people purchase a villa together?",
        aFr: "Une acquisition conjointe est possible, sous réserve d'une structure juridique et contractuelle adaptée.",
        aEn: "Joint acquisition may be possible, subject to the appropriate legal and contractual structure.",
      },
      {
        qFr: "Les permis et documents fonciers sont-ils consultables ?",
        qEn: "Are construction permits and land documents available for review?",
        aFr: "Les documents fonciers, permis et autorisations du projet sont mis à disposition lors de la due diligence, selon leur état au moment de l'acquisition.",
        aEn: "Relevant land documents, permits and project approvals will be made available during the due diligence process, according to their status at the time of acquisition.",
      },
    ],
  },
  {
    id: "prix",
    titleFr: "Prix et sécurisation des paiements",
    titleEn: "Purchase price & payment security",
    items: [
      {
        qFr: "Combien coûte une villa ?",
        qEn: "How much does a villa cost?",
        aFr: "Le prix d’acquisition d’une villa de deux chambres est de 297 000 USD, hors mobilier et frais d’acquisition. Avec le pack mobilier indicatif, le total est de 317 000 USD avant frais d’acquisition.",
        aEn: "The purchase price for a two-bedroom villa is USD 297,000, excluding furnishing and acquisition costs. With the indicative furniture package, the total is USD 317,000 before acquisition costs.",
        table: {
          titleFr: "Répartition indicative du prix d'acquisition",
          titleEn: "Villa acquisition — indicative price breakdown",
          headFr: "297 000 $",
          headEn: "$297,000",
          rows: [
            { lf: "Construction de la villa", le: "Villa construction", v: "$235,000" },
            { lf: "Bail foncier", le: "Land leasehold", v: "$35,000" },
            { lf: "Architecture et études", le: "Architecture & studies", v: "$7,000" },
            { lf: "Contribution aux espaces communs", le: "Common facilities contribution", v: "$20,000" },
          ],
          optFr: "Pack mobilier (option)",
          optEn: "Optional furniture package",
          optValue: "$20,000",
          totalFr: "Total avec mobilier",
          totalEn: "Total furnished acquisition",
          totalValue: "$317,000",
        },
      },
      {
        qFr: "Que comprend le prix d'acquisition ?",
        qEn: "What is included in the acquisition price?",
        aFr: "Le prix comprend la construction de la villa, le bail foncier, les études architecturales et techniques, et une contribution aux espaces communs, selon le détail de l'acte d'acquisition.",
        aEn: "The price includes villa construction, the land leasehold, architectural and technical studies, and a contribution towards the shared facilities, as detailed in the acquisition agreement.",
      },
      {
        qFr: "Le mobilier est-il inclus ?",
        qEn: "Is furniture included in the purchase price?",
        aFr: "Non. Un pack mobilier clé en main est proposé en option, au prix indicatif de USD 20 000.",
        aEn: "No. An optional turnkey furniture package is available for an indicative price of USD 20,000.",
      },
      {
        qFr: "Comment mes paiements sont-ils sécurisés ?",
        qEn: "How are my payments secured?",
        aFr: "Les paiements passent par un compte séquestre tenu par le notaire désigné. Les fonds sont libérés au constructeur et aux intervenants concernés selon l'échéancier contractuel et les étapes de construction.",
        aEn: "Purchase payments are made through an escrow account held by the appointed notary. Funds are released to the contractor and relevant parties according to the agreed contractual payment schedule and construction milestones.",
      },
      {
        qFr: "Dois-je payer la totalité comptant ?",
        qEn: "Do I have to pay the full purchase price upfront?",
        aFr: "Non. Les paiements sont échelonnés selon le calendrier d'acquisition et de construction convenu.",
        aEn: "No. Payments are structured in instalments according to the agreed acquisition and construction schedule.",
      },
      {
        qFr: "Quand les paiements de construction sont-ils libérés ?",
        qEn: "When are construction payments released?",
        aFr: "Ils sont libérés selon les étapes et conditions de construction prévues dans le contrat signé.",
        aEn: "Payments are released according to the construction milestones and conditions established in the signed agreement.",
      },
      {
        qFr: "Puis-je payer depuis un compte bancaire étranger ?",
        qEn: "Can I make payments from an overseas bank account?",
        aFr: "Oui, les virements internationaux sont possibles avec les instructions bancaires officielles remises lors de l'acquisition.",
        aEn: "International bank transfers can be arranged using the official banking instructions provided during the acquisition process.",
      },
      {
        qFr: "Y a-t-il des frais d'acquisition supplémentaires ?",
        qEn: "Are there any additional acquisition costs?",
        aFr: "Les taxes, frais juridiques et de notaire, frais bancaires ou services optionnels applicables sont détaillés avant la signature de l'acte final.",
        aEn: "Any applicable taxes, legal fees, notary fees, bank charges or optional services will be detailed before signing the final agreement.",
      },
      {
        qFr: "Comment réserver une villa ?",
        qEn: "How can I reserve a villa?",
        aFr: "Contactez notre équipe commerciale pour confirmer la disponibilité, choisir votre villa et recevoir les conditions de réservation. Un premier acompte de 10 % du prix d'acquisition confirme la réservation et bloque la parcelle à votre nom.",
        aEn: "Contact our sales team to confirm availability, select your preferred villa and receive the reservation conditions. A first deposit of 10% of the acquisition price confirms the reservation and holds the plot in your name.",
      },
      {
        qFr: "Que se passe-t-il en cas d'annulation ?",
        qEn: "What happens if I decide to cancel my purchase?",
        aFr: "Les conditions d'annulation et de remboursement dépendent du stade de l'acquisition et des termes du contrat de réservation ou d'achat signé.",
        aEn: "Cancellation and refund conditions depend on the stage of acquisition and the terms of the signed reservation or purchase agreement.",
      },
    ],
  },
  {
    id: "construction",
    titleFr: "Construction et livraison",
    titleEn: "Construction & delivery",
    items: [
      {
        qFr: "Quand la construction commence-t-elle ?",
        qEn: "When will construction begin?",
        aFr: `Le calendrier actuel de la phase 3 prévoit un démarrage en ${PHASE3_BUILD_START.fr}, sous réserve de l’état d’avancement du projet et des conditions contractuelles.`,
        aEn: `The current Phase 3 schedule anticipates commencement in ${PHASE3_BUILD_START.en}, subject to project readiness and contractual conditions.`,
      },
      {
        qFr: "Combien de temps dure la construction ?",
        qEn: "How long will construction take?",
        aFr: `La durée estimée est d’environ ${BUILD_DURATION_MONTHS} mois à compter du démarrage effectif.`,
        aEn: `The estimated construction period is approximately ${BUILD_DURATION_MONTHS} months from the actual start date.`,
      },
      {
        qFr: "Recevrai-je des nouvelles de l'avancement ?",
        qEn: "Will I receive construction progress updates?",
        aFr: "Les modalités de reporting du chantier sont communiquées aux propriétaires tout au long du développement.",
        aEn: "Construction progress reporting arrangements will be communicated to owners throughout the development process.",
      },
      {
        qFr: "Puis-je visiter le chantier ?",
        qEn: "Can I visit the construction site?",
        aFr: "Des visites peuvent être organisées à l'avance, selon l'activité du chantier et les règles de sécurité.",
        aEn: "Site visits may be arranged in advance, subject to construction activity and safety requirements.",
      },
      {
        qFr: "Puis-je personnaliser ma villa ?",
        qEn: "Can I personalise my villa?",
        aFr: "Les demandes de personnalisation sont étudiées selon l'étape de construction, la faisabilité technique et les coûts associés.",
        aEn: "Personalisation requests may be considered depending on the construction stage, technical feasibility and associated costs.",
      },
      {
        qFr: "Que se passe-t-il en cas de retard ?",
        qEn: "What happens if construction is delayed?",
        aFr: "Les procédures, responsabilités et éventuels recours contractuels en cas de retard sont définis dans le contrat de construction.",
        aEn: "The applicable procedures, responsibilities and any contractual remedies relating to construction delays are defined in the construction agreement.",
      },
      {
        qFr: "Existe-t-il une garantie de construction ?",
        qEn: "Is there a construction warranty?",
        aFr: "Les garanties, périodes de responsabilité pour vices et couvertures applicables sont précisées dans le contrat de construction final.",
        aEn: "Construction warranties, defect liability periods and applicable coverage will be specified in the final construction agreement.",
      },
      {
        qFr: "Puis-je séjourner sur place pendant la construction ?",
        qEn: "Can I stay at Desa Laguna during the construction of my villa?",
        aFr: `${COMPLIMENTARY_STAY.nights} nuits offertes. ${COMPLIMENTARY_STAY.fr}`,
        aEn: `${COMPLIMENTARY_STAY.nights} complimentary nights. ${COMPLIMENTARY_STAY.en}`,
      },
    ],
  },
  {
    id: "equipements",
    titleFr: "La villa et les équipements",
    titleEn: "Villa facilities & lifestyle",
    items: [
      {
        qFr: "Quels équipements dans chaque villa ?",
        qEn: "What facilities are included in each villa?",
        aFr: "Chaque villa est conçue avec deux chambres, une piscine privée, des espaces de vie, une cuisine et des extérieurs privés, selon les spécifications architecturales convenues.",
        aEn: "Each villa is designed with two bedrooms, a private swimming pool, living spaces, kitchen facilities and private outdoor areas, according to the agreed architectural specifications.",
      },
      {
        qFr: "Quels équipements partagés seront disponibles ?",
        qEn: "What shared facilities will be available?",
        aFr: "Le domaine prévoit un court de padel, un terrain de pétanque, un lounge extérieur et un espace BBQ, ainsi qu'une réception et un parking.",
        aEn: "The development includes a padel court, a pétanque court, an outdoor lounge and a BBQ area, together with planned reception and parking facilities.",
        facilities: [
          { fr: "Court de padel", en: "Padel court" },
          { fr: "Terrain de pétanque", en: "Pétanque court" },
          { fr: "Lounge extérieur", en: "Outdoor lounge" },
          { fr: "Espace BBQ", en: "BBQ area" },
          { fr: "Réception", en: "Reception" },
          { fr: "Parking", en: "Parking" },
        ],
        noteFr: "Équipements définitifs soumis au plan directeur approuvé. Visuels illustratifs, non contractuels.",
        noteEn: "Final facilities are subject to the approved master plan. Illustrative images, not actual photographs of Desa Laguna.",
      },
      {
        qFr: "Les équipements partagés sont-ils ouverts au public ?",
        qEn: "Are shared facilities open to the public?",
        aFr: "Ils sont destinés aux propriétaires, résidents et leurs invités, selon le règlement de la communauté.",
        aEn: "The shared facilities are intended for Desa Laguna owners, residents and their guests, subject to the community rules.",
      },
      {
        qFr: "Y aura-t-il un parking ?",
        qEn: "Will there be parking available?",
        aFr: "Le plan du domaine prévoit un espace de stationnement partagé. Les modalités d’accès sont à confirmer.",
        aEn: "The estate plan includes a shared parking area. Access arrangements are to be confirmed.",
      },
      {
        qFr: "Puis-je vivre en permanence dans ma villa ?",
        qEn: "Can I live in my villa permanently?",
        aFr: "Les propriétaires peuvent y séjourner longuement, selon leur statut migratoire, leurs droits contractuels et la réglementation applicable.",
        aEn: "Owners may use their villas for extended personal stays, subject to their immigration status, contractual rights and applicable regulations.",
      },
      {
        qFr: "Ma famille et mes amis peuvent-ils y séjourner ?",
        qEn: "Can my family and friends stay in my villa?",
        aFr: "Oui, dans le respect du règlement de la communauté et, le cas échéant, en coordination avec l'équipe de gestion.",
        aEn: "Yes, subject to the community rules and coordination with the management team where applicable.",
      },
    ],
  },
  {
    id: "location",
    titleFr: "Usage personnel et gestion locative",
    titleEn: "Personal use & rental management",
    items: [
      {
        qFr: "Puis-je utiliser ma villa quand je veux ?",
        qEn: "Can I use my villa whenever I want?",
        aFr: "Oui. Les propriétaires disposent de leur villa pour un usage personnel, dans le respect des réservations clients confirmées et des modalités de gestion applicables.",
        aEn: "Yes. Owners can enjoy their villas for personal use, subject to any confirmed guest reservations and applicable management arrangements.",
      },
      {
        qFr: "Suis-je obligé de louer ma villa ?",
        qEn: "Am I required to rent out my villa?",
        aFr: "Vous pouvez réserver la villa à votre usage personnel, selon les conditions d’acquisition et le règlement du domaine.",
        aEn: "You can keep the villa for personal use, subject to the purchase terms and community rules.",
      },
      {
        qFr: "Puis-je choisir ma propre société de gestion ?",
        qEn: "Can I choose my own rental management company?",
        aFr: RENTAL_MANAGEMENT_TERMS.fr,
        aEn: RENTAL_MANAGEMENT_TERMS.en,
      },
      {
        qFr: "Qu'est-ce que Stay ?",
        qEn: "Who is Stay?",
        aFr: "Stay est le partenaire local de gestion hôtelière et immobilière, chargé des villas en location et de la coordination des opérations quotidiennes.",
        aEn: "Stay is the designated local hospitality and property management partner responsible for managing participating rental villas and coordinating daily operations.",
      },
      {
        qFr: "Quels services comprend la gestion locative ?",
        qEn: "What services are included in rental management?",
        aFr: "Le programme couvre les réservations, l'arrivée et le départ des clients, la coordination du ménage, le marketing, la gestion des plateformes, l'assistance aux clients et la coordination de l'entretien, selon le contrat de gestion.",
        aEn: "The management programme is intended to cover guest reservations, check-in and check-out, housekeeping coordination, marketing, booking platform management, guest assistance and property maintenance coordination, as detailed in the management agreement.",
      },
      {
        qFr: "Sur quelles plateformes ma villa sera-t-elle diffusée ?",
        qEn: "On which platforms will my villa be advertised?",
        aFr: "La stratégie locative peut inclure des plateformes internationales comme Airbnb et Booking.com, ainsi que des canaux directs, selon la stratégie de gestion.",
        aEn: "The rental strategy may include international booking platforms such as Airbnb and Booking.com, as well as direct booking channels, depending on the management strategy.",
      },
      {
        qFr: "Puis-je bloquer des dates pour mes vacances ?",
        qEn: "Can I block dates for my personal holidays?",
        aFr: "Oui. Les propriétaires participant au programme peuvent bloquer des dates disponibles pour leur usage personnel, dans le respect des réservations déjà confirmées.",
        aEn: "Yes. Owners participating in the rental programme can request to block available dates for personal use, provided existing guest reservations are respected.",
      },
      {
        qFr: "Puis-je gérer mon investissement depuis l'étranger ?",
        qEn: "Can I manage my investment entirely from overseas?",
        aFr: "Oui. Le programme de gestion professionnelle est conçu pour les propriétaires à l'étranger qui ne souhaitent pas gérer le quotidien.",
        aEn: "Yes. The professional management programme is designed to support overseas owners who do not wish to manage daily villa operations themselves.",
      },
    ],
  },
  {
    id: "revenus",
    titleFr: "Revenus locatifs et performance",
    titleEn: "Rental income & financial performance",
    items: [
      {
        qFr: "Quel revenu locatif ma villa peut-elle générer ?",
        qEn: "How much rental income can my villa generate?",
        aFr: "Selon les projections financières actuelles, le revenu net annuel estimé varie selon le taux d'occupation et les hypothèses d'exploitation.",
        aEn: "Based on the current financial projections, estimated annual net rental income varies according to occupancy levels and operating assumptions.",
        yields: rentalYields,
        noteFr: "Simulation d’une année locative complète à 300 USD par nuit, avec 90 % des réservations via des plateformes. Base de 317 000 USD avec mobilier, avant frais d’acquisition et fiscalité personnelle.",
        noteEn: "Full rental-year simulation at USD 300 per night, with 90% of bookings through platforms. Based on USD 317,000 including furnishing, before acquisition costs and personal taxes.",
      },
      {
        qFr: "Quel taux d’occupation la phase 1 a-t-elle enregistré au démarrage ?",
        qEn: "What was Phase 1’s initial occupancy rate?",
        aFr: `Les ${PHASE1_RENTAL_VILLA_COUNT} villas en location ont enregistré ${PHASE1_INITIAL_OCCUPANCY} % d’occupation sur la période de démarrage ouverte mi-octobre 2026, selon les données communiquées en décembre 2026. L’occupation future peut varier selon la saison et les conditions d’exploitation.`,
        aEn: `The ${PHASE1_RENTAL_VILLA_COUNT} rental villas recorded ${PHASE1_INITIAL_OCCUPANCY}% occupancy during the initial operating period that began in mid-October 2026, as reported in December 2026. Future occupancy may vary with seasonality and operating conditions.`,
      },
      {
        qFr: "Les rendements sont-ils garantis ?",
        qEn: "Are rental returns guaranteed?",
        aFr: "Non. Les projections sont indicatives et dépendent de l'occupation, des tarifs, de la saisonnalité, des charges, de la fiscalité et du marché.",
        aEn: "No. Rental projections are indicative and depend on occupancy, nightly rates, seasonality, operating expenses, taxation and market conditions.",
      },
      {
        qFr: "Quelles charges sont déduites des revenus ?",
        qEn: "What expenses are deducted from rental income?",
        aFr: "Les projections intègrent les commissions des plateformes, les frais de gestion, les charges d'exploitation et les hypothèses fiscales. Les déductions réelles dépendent du contrat de gestion et des résultats.",
        aEn: "The financial projections take into account estimated booking platform commissions, management fees, operating expenses and applicable tax assumptions. Actual deductions will depend on the management agreement and operating results.",
      },
      {
        qFr: "Quels sont les frais de gestion locative ?",
        qEn: "What are the rental management fees?",
        aFr: "Le modèle financier actuel retient 15 % du revenu locatif brut pour la gestion et environ 15 % de coûts OTA. Les frais définitifs figurent dans le contrat de gestion.",
        aEn: "The current financial model assumes a management fee of 15% of gross rental income and estimated OTA booking costs of 15%. Final fees are subject to the management agreement.",
      },
      {
        qFr: "À quelle fréquence recevrai-je mes revenus ?",
        qEn: "How often will I receive my rental income?",
        aFr: "Les revenus nets sont transférés trimestriellement sur le compte bancaire désigné, après déductions et rapprochement financier.",
        aEn: "Net rental proceeds are scheduled to be transferred quarterly to the owner's designated bank account, following the applicable deductions and financial reconciliation.",
      },
      {
        qFr: "Mon revenu peut-il être versé à l'étranger ?",
        qEn: "Can my rental income be transferred to my overseas bank account?",
        aFr: "Oui, les virements internationaux sont possibles selon les exigences bancaires, la réglementation et les frais de transfert.",
        aEn: "International transfers can be arranged subject to banking requirements, applicable regulations and transfer fees.",
      },
      {
        qFr: "Recevrai-je des rapports financiers ?",
        qEn: "Will I receive financial reports?",
        aFr: "Les modalités de reporting sont précisées dans le contrat de gestion locative, afin de donner aux propriétaires une visibilité sur la performance de leur bien.",
        aEn: "The management reporting arrangements will be specified in the rental management agreement to provide owners with visibility over their property's financial performance.",
      },
    ],
  },
  {
    id: "entretien",
    titleFr: "Entretien, fiscalité et revente",
    titleEn: "Maintenance, taxation & resale",
    items: [
      {
        qFr: "Qui entretient ma villa ?",
        qEn: "Who is responsible for maintaining my villa?",
        aFr: "Une équipe locale de gestion et de maintenance peut coordonner l'entretien courant, la piscine, le jardin, les réparations et les autres services. Les coûts et responsabilités figurent dans le contrat de gestion.",
        aEn: "A local property management and maintenance team can coordinate routine maintenance, swimming pool servicing, gardening, repairs and other required services. Applicable costs and responsibilities are defined in the management agreement.",
      },
      {
        qFr: "Dois-je payer des impôts sur mes revenus locatifs ?",
        qEn: "Do I have to pay taxes on my rental income?",
        aFr: "Les revenus locatifs et les activités liées au bien peuvent être soumis à la fiscalité indonésienne. Vos obligations dépendent aussi de votre pays de résidence fiscale. Un conseil fiscal indépendant est recommandé.",
        aEn: "Rental income and property-related activities may be subject to Indonesian taxation. Your personal tax obligations may also depend on your country of tax residence. Independent tax advice is recommended.",
      },
      {
        qFr: "Puis-je revendre ma villa avant la fin du leasehold ?",
        qEn: "Can I resell my villa before the leasehold expires?",
        aFr: "Oui, sous réserve des clauses de transfert du contrat de leasehold et des exigences légales applicables. La durée restante du bail fait partie de la transaction.",
        aEn: "Yes, subject to the transfer provisions of the leasehold agreement and applicable legal requirements. The remaining contractual leasehold period will form part of the resale transaction.",
      },
    ],
  },
];

export const FAQ_TOTAL = FAQ_SECTIONS.reduce((total, section) => total + section.items.length, 0);
