# Déploiement (non effectué)

Rien n'est publié à ce jour. Aucun domaine acheté, aucun DNS modifié.

## Cloudflare Pages (recommandé)
Vérifié le 2026-11-28 : plan gratuit = 500 builds/mois, 20 000 fichiers/site, 25 MiB/fichier, requêtes statiques gratuites et illimitées. Les conditions peuvent changer : relire https://developers.cloudflare.com/pages/platform/limits/.
1. Pousser le dépôt sur GitHub.
2. Cloudflare → Workers & Pages → Create → Pages → connecter le dépôt.
3. Build command : `npm run build` · Output : `dist` · Node ≥ 22.
4. Variable `PUBLIC_SITE_URL` (ex. l'URL `*.pages.dev`), puis `PUBLIC_CONTACT_EMAIL`.
5. Le fichier `public/_headers` applique les en-têtes de sécurité.

## GitHub Pages (moins adapté)
Les conditions de GitHub Pages interdisent un usage principalement commercial (hébergement d'activité en ligne, e-commerce). Un annuaire monétisé peut tomber dans ce cadre : préférer Cloudflare Pages.
