/** Langues du site. Le français est la langue source : toute clé manquante ailleurs retombe sur le français. */
export const LOCALES = ['fr', 'en', 'es', 'ca', 'de', 'ru', 'it', 'ar'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'fr';

export interface LocaleMeta {
  /** Nom de la langue dans sa propre langue. */
  label: string;
  dir: 'ltr' | 'rtl';
  /** Étiquette BCP 47 pour Intl (dates, nombres, pluriels). */
  tag: string;
  /** Valeur Open Graph. */
  og: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  fr: { label: 'Français', dir: 'ltr', tag: 'fr-FR', og: 'fr_FR' },
  en: { label: 'English', dir: 'ltr', tag: 'en-GB', og: 'en_GB' },
  es: { label: 'Español', dir: 'ltr', tag: 'es-ES', og: 'es_ES' },
  ca: { label: 'Català', dir: 'ltr', tag: 'ca-ES', og: 'ca_ES' },
  de: { label: 'Deutsch', dir: 'ltr', tag: 'de-DE', og: 'de_DE' },
  ru: { label: 'Русский', dir: 'ltr', tag: 'ru-RU', og: 'ru_RU' },
  it: { label: 'Italiano', dir: 'ltr', tag: 'it-IT', og: 'it_IT' },
  // ar-MA : chiffres latins et calendrier grégorien (usage du Maghreb, public principal en France).
  ar: { label: 'العربية', dir: 'rtl', tag: 'ar-MA', og: 'ar_AR' },
};

export const isLocale = (v: unknown): v is Locale => typeof v === 'string' && (LOCALES as readonly string[]).includes(v);

/** Chemin neutre (« /garages/ ») → chemin localisé (« /en/garages/ »). Le français n'a pas de préfixe. */
export function localizedPath(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) return path;
  return path === '/' ? `/${locale}/` : `/${locale}${path}`;
}
