import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { hasDemoData } from '../lib/garages';

export const GET: APIRoute = () => {
  // Données fictives présentes : on demande aux robots de ne rien indexer.
  const lines = hasDemoData ? ['User-agent: *', 'Disallow: /'] : ['User-agent: *', 'Allow: /', ...(SITE.url ? [`Sitemap: ${new URL('/sitemap-index.xml', SITE.url).href}`] : [])];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
