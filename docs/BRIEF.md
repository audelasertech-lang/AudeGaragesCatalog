# Garage Aude — product brief & plan MVP

## Brief
Annuaire francophone des garages et services auto de l'Aude (11, Occitanie).
1. **Utilité** : trouver un garage par commune, service ou nom ; contact direct (appel, site web).
2. **Monétisation (plus tard)** : fiche enrichie payante, emplacement sponsorisé, publicité — toujours signalés.
3. **Contacts B2B** : service séparé de contenu IA pour garages (posts, promos saisonnières, bannières, mini-sites), présenté sur /publicite/.
Principe : annuaire honnête (aucun avis/note/certificat inventé), source + date de vérification sur chaque fiche.

## Pages MVP
Accueil (recherche) · /garages/ (filtres en direct, URL partageable) · /communes/ et /communes/[slug]/ · /services/ et /services/[slug]/ · /garages/[slug]/ · /ajouter-un-garage/ · /publicite/ · /contact/ · /mentions-legales/ · /politique-de-confidentialite/ · 404.
Les pages commune/service ne sont générées que si elles ont au moins un garage (pas de pages vides).

## Architecture
Astro (statique) + TypeScript + Tailwind v4. Aucune base de données, aucun login, aucun paiement.
- `src/types/garage.ts` — modèle (Garage, Commune, Service)
- `src/data/` — garages.ts (mock explicites `isDemo`), communes.ts, services.ts
- `src/lib/garages.ts` — validation au build, tri, helpers
- `src/components/` — Header, Footer, SearchForm, GarageCard, ListingBadge, AdSlot, FormField, Breadcrumbs
- `src/scripts/form.ts` — formulaires statiques (endpoint tiers → mailto → « non connecté »)
- `src/config/site.ts` — config + variables `PUBLIC_*` (voir `.env.example`)

## Garde-fous
- Tant que des fiches `isDemo` existent : bandeau de démonstration, `noindex`, `robots.txt` en `Disallow: /`.
- Pages juridiques : structure seulement, aucune donnée légale inventée.
- Formulaires : consentement explicite, champ piège anti-spam, rien n'est envoyé tant qu'aucun canal n'est configuré.

## Tâches suivantes (ordre)
1. Renseigner courriel de contact et éditeur (mentions légales, confidentialité) — **informations du propriétaire**.
2. Collecter de vraies fiches (déclarations des garages, sites officiels) → `src/data/garages.ts`, retirer `isDemo`.
3. Choisir un canal de formulaire conforme RGPD (mailto ou service tiers hébergé dans l'UE).
4. Déployer sur Cloudflare Pages, renseigner `PUBLIC_SITE_URL` (active canonical + sitemap).
5. Enrichir les textes communes/services avec des faits locaux vérifiés.
6. Définir et publier la grille tarifaire /publicite/ (sans promesse de trafic).
7. Statistiques respectueuses de la vie privée (sans cookies) si souhaité.
