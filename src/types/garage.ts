export type ListingType = 'free' | 'featured' | 'sponsored';

export type DayKey = 'lun' | 'mar' | 'mer' | 'jeu' | 'ven' | 'sam' | 'dim';

/** Créneaux d'ouverture par jour, ex. ["08:00–12:00", "14:00–18:00"]. Jour absent = information inconnue. */
export type OpeningHours = Partial<Record<DayKey, string[] | 'ferme'>>;

export interface Garage {
  /** Identifiant stable, ne jamais le réutiliser. */
  id: string;
  name: string;
  /** Segment d'URL unique : /garages/<slug>/ */
  slug: string;
  /** Slug de la commune (voir src/data/communes.ts) */
  commune: string;
  address: string;
  postalCode: string;
  phone?: string;
  website?: string;
  /** Slugs de services (voir src/data/services.ts) */
  services: string[];
  openingHours?: OpeningHours;
  /** Uniquement des faits confirmés. */
  description?: string;
  /** D'où vient l'information (ex. « Déclaré par le garage », « Site officiel du garage »). */
  source: string;
  /** Date ISO (AAAA-MM-JJ) de la dernière vérification. */
  lastVerifiedAt: string;
  listingType: ListingType;
  /** true = donnée fictive de démonstration, jamais à publier comme réelle. */
  isDemo?: boolean;
}

export interface Commune {
  slug: string;
  name: string;
  postalCodes: string[];
  /** Repère géographique factuel, court. */
  tagline: string;
  /** Texte utile (2–3 phrases) propre à la commune. */
  intro: string;
}

export interface Service {
  slug: string;
  name: string;
  short: string;
  intro: string;
  /** Conseils généraux, sans prix ni promesse. */
  tips: string[];
  /** Questions utiles à poser au garage. */
  questions: string[];
}
