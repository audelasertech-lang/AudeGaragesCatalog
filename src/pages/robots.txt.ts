import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { hasDemoData, hasUnverified } from '../lib/garages';

export const GET: APIRoute = () => {
  // Données fictives présentes : on demande aux robots de ne rien indexer.
  const lines = (hasDemoData || hasUnverified) ? ['User-agent: *', 'Disallow: /'] : ['User-agent: *', 'Allow: /', `Sitemap: ${SITE.url}/sitemap-index.xml`];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
