import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { hasDemoData, hasUnverified } from '../lib/garages';

export const GET: APIRoute = () => {
  // Données fictives : rien à explorer. Sinon on laisse explorer : chaque page porte sa propre balise robots
  // (tant que des fiches ne sont pas vérifiées, seul l'accueil est indexable et aucun sitemap n'est annoncé).
  const lines = hasDemoData ? ['User-agent: *', 'Disallow: /'] : ['User-agent: *', 'Allow: /', ...(hasUnverified ? [] : [`Sitemap: ${SITE.url}/sitemap-index.xml`])];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
