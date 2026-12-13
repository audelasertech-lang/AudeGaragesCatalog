import type { Garage } from '../types/garage';
import { localizedPath, type Locale } from '../i18n/config';
import { communeBySlug } from '../data/communes';

/** « C'est mon garage » : page Professionnels, formulaire prérempli avec la fiche. */
export const claimHref = (g: Garage, locale: Locale) =>
  `${localizedPath(locale, '/publicite/')}?${new URLSearchParams({ garage: g.name, commune: communeBySlug(g.commune)?.name ?? '', cp: g.postalCode, adresse: g.address })}#fiche`;
