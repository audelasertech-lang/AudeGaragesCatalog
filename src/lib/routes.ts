import { garages, activeCommunes, activeServices } from './garages';

export interface Route {
  view: 'home' | 'garages' | 'garage' | 'communes' | 'commune' | 'services' | 'service' | 'add' | 'contact' | 'pro' | 'favorites' | 'legal' | 'privacy';
  /** Chemin neutre (sans langue). */
  path: string;
  props?: Record<string, unknown>;
}

/** Toutes les pages du site. Chaque route est générée dans chaque langue par src/pages/[...slug].astro. */
export const routes: Route[] = [
  { view: 'home', path: '/' },
  { view: 'garages', path: '/garages/' },
  ...garages.map((g): Route => ({ view: 'garage', path: `/garages/${g.slug}/`, props: { garage: g } })),
  { view: 'communes', path: '/communes/' },
  ...activeCommunes.map((c): Route => ({ view: 'commune', path: `/communes/${c.slug}/`, props: { slug: c.slug } })),
  { view: 'services', path: '/services/' },
  ...activeServices.map((s): Route => ({ view: 'service', path: `/services/${s.slug}/`, props: { slug: s.slug } })),
  { view: 'favorites', path: '/favoris/' },
  { view: 'add', path: '/ajouter-un-garage/' },
  { view: 'contact', path: '/contact/' },
  { view: 'pro', path: '/publicite/' },
  { view: 'legal', path: '/mentions-legales/' },
  { view: 'privacy', path: '/politique-de-confidentialite/' },
];
