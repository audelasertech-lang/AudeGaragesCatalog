export type ListingType = 'free' | 'featured' | 'sponsored';

export type DayKey = 'lun' | 'mar' | 'mer' | 'jeu' | 'ven' | 'sam' | 'dim';

/** Créneaux d'ouverture par jour, ex. ["08:00–12:00", "14:00–18:00"]. Jour absent = information inconnue. */
export type OpeningHours = Partial<Record<DayKey, string[] | 'ferme'>>;

/** Photo affichée sur la carte et la fiche. Fichier local dans public/garages/ (voir docs/PHOTOS.md). */
export interface GarageImage {
  /** Chemin local, ex. /garages/mon-garage-carcassonne.webp */
  src: string;
  /** Texte alternatif ; à défaut : nom du garage + commune. */
  alt?: string;
  /** Auteur / titulaire des droits (affiché sous la photo). */
  credit?: string;
  /** Licence ou autorisation (ex. « CC BY-SA 4.0 », « Autorisation du garage »). */
  license?: string;
  /** Page d'origine de la photo, pour traçabilité. */
  sourceUrl?: string;
}

/** Photo trouvée mais NON publiée : en attente d'autorisation ou de téléchargement. Jamais affichée. */
export interface PhotoCandidate {
  url: string;
  pageUrl?: string;
  license?: string;
  credit?: string;
  status: 'libre' | 'autorisation_a_demander' | 'a_verifier';
}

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
  /** Photo publiée (fichier local). Détectée aussi automatiquement : public/garages/<slug>.webp|jpg|png|avif */
  image?: GarageImage;
  /** Photo candidate non publiée (interne). */
  photoCandidate?: PhotoCandidate;
  /** SIRET (identifiant public d'établissement) — interne, sert à éviter les doublons. */
  siret?: string;
  /** true = donnée fictive de démonstration, jamais à publier comme réelle. */
  isDemo?: boolean;
  /** true = données administratives SIRENE seulement (nom, adresse) : activité réelle, services et contact non vérifiés. */
  unverified?: boolean;
}

export interface Commune {
  slug: string;
  name: string;
  postalCodes: string[];
  /** Repère géographique factuel, court. */
  tagline: string;
  /** Texte utile (2–3 phrases) propre à la commune ; vide pour les communes générées automatiquement. */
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
