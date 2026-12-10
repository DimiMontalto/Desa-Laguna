# Desa Laguna

Site de présentation et de réservation de visites à Mushroom Bay. Il utilise React, TanStack Start et un Cloudflare Worker. Les images du site sont dans `public/images`.

## Développement

Utiliser Node.js 24 et exécuter `npm ci` puis `npm run build`. Pour tester les réservations localement, appliquer le schéma avec `npx wrangler d1 migrations apply DB --local`, puis démarrer `npm run dev`.

## Publication

ChatGPT Sites héberge le Worker et rattache la base D1 au binding `DB`. Appliquer les migrations de `drizzle/` à la base de destination avant d'ouvrir le formulaire au public.

L'espace `/admin` utilise la connexion ChatGPT. Définir `DESA_LAGUNA_ADMIN_EMAIL` dans les variables serveur de Sites. Sans cette variable, l'administration refuse toutes les connexions. Les opérations de lecture et de mise à jour exigent l'identité authentifiée fournie par Sites et vérifient cette adresse côté serveur.

Le dépôt contient le code, les médias et le schéma de la base. Les réservations historiques doivent être récupérées séparément auprès de l'ancien hébergeur.

## Mesure d’audience et de campagne

Configurer les variables serveur `DESA_LAGUNA_GA4_ID` et `DESA_LAGUNA_META_PIXEL_ID` dans Sites pour activer les services correspondants sur les pages publiques. Les tags attendent l'accord du visiteur pour leur catégorie. Le pied de page permet de modifier cet accord.

GA4 reçoit les événements `page_view`, `whatsapp_click` et `generate_lead`. Meta reçoit `PageView`, `WhatsAppClick` et `Lead`. La demande de brochure déclenche l'événement après son enregistrement. Dans le flux Web GA4, désactiver la mesure avancée des formulaires, des clics sortants et des changements de page dans l’historique du navigateur pour éviter de compter deux fois les actions mesurées par le site.

Avant le lancement, valider les événements dans DebugView et Test Events avec les identifiants de test. Vérifier les parcours anglais et français, la navigation sans rechargement et les liens WhatsApp. Après refus ou retrait de l'accord, vérifier l'absence de nouveaux événements de mesure.

## Recette avant campagne

- Appliquer la migration `0001_brochure_leads.sql`. Les demandes de dossier et leur origine de campagne sont accessibles dans `/admin?view=brochures` aux comptes administrateurs. Définir `DESA_LAGUNA_BROCHURE_URL` avec l’URL HTTPS du dossier approuvé pour afficher le lien après enregistrement de la demande. Sans cette variable, l’équipe répond depuis la file de suivi. Valider la destination et le circuit de traitement avant de relier un CRM externe.
- Confirmer le statut opérationnel de la phase 2, le tracé piéton et sa distance à la plage, la capacité autorisée, l’attribution des places de parking et le calendrier de démarrage. Le site utilise mars 2027 comme objectif indicatif du dépôt et compte 18 mois depuis le début effectif du chantier.
- Documenter la date de fin de la mesure d’occupation initiale et le calcul des nuitées réservées rapportées aux nuitées disponibles. Préparer les revenus d’exploitation vérifiés et les témoignages autorisés avant leur publication.
- Faire valider par l’équipe projet les informations juridiques (société, promoteurs, permis, séquestre, réservation, annulation, garanties et confidentialité) et les hypothèses de taxe et de gestion du simulateur. Préparer les adresses professionnelles sur le domaine et contrôler leur réception avant de remplacer le contact actuel.
- Après publication, vérifier `/sitemap.xml` et `/robots.txt` sur le domaine public et transmettre le sitemap dans Google Search Console. Contrôler le parcours de la campagne australienne, les conversions Web et WhatsApp, ainsi que le rendu sur mobile. Tester la récupération des taux BCE dans le Worker publié. Le simulateur calcule en USD et propose USD, AUD, EUR, GBP et SGD.

La page Australie ouvre le simulateur avec `market=au`. Les campagnes peuvent préciser le marché avec `market=fr`, `market=gb` ou `market=sg`. Le choix de devise dans le simulateur reste prioritaire sur le marché et la région du navigateur. Le taux de référence de la BCE est daté. Au-delà de sept jours sans taux de référence disponible, l’affichage revient en USD.
