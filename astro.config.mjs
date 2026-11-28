// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// URL publique du site (ex. https://garage-aude.pages.dev). Optionnelle tant que le site n'est pas publié.
const site = process.env.PUBLIC_SITE_URL || undefined;

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Le sitemap n'a de sens que lorsque l'URL publique est connue.
  integrations: site ? [sitemap()] : [],
  vite: { plugins: [tailwindcss()] },
});
