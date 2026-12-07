# Desa Laguna

Site de présentation et de réservation de visites à Mushroom Bay. Il utilise React, TanStack Start et un Cloudflare Worker. Les images du site sont dans `public/images`.

## Développement

Utiliser Node.js 24 et exécuter `npm ci` puis `npm run build`. Pour tester les réservations localement, appliquer le schéma avec `npx wrangler d1 migrations apply DB --local`, puis démarrer `npm run dev`.

## Publication

ChatGPT Sites héberge le Worker et rattache la base D1 au binding `DB`. Appliquer les migrations de `drizzle/` à la base de destination avant d'ouvrir le formulaire au public.

L'espace `/admin` utilise la connexion ChatGPT. Définir `DESA_LAGUNA_ADMIN_EMAIL` dans les variables serveur de Sites. Sans cette variable, l'administration refuse toutes les connexions. Les opérations de lecture et de mise à jour exigent l'identité authentifiée fournie par Sites et vérifient cette adresse côté serveur.

Le dépôt contient le code, les médias et le schéma de la base. Les réservations historiques doivent être récupérées séparément auprès de l'ancien hébergeur.
