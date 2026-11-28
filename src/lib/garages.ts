import { garages as rawGarages } from '../data/garages';
import { communes, communeBySlug } from '../data/communes';
import { services, serviceBySlug } from '../data/services';
import type { Garage, ListingType, DayKey } from '../types/garage';

/** Valide les données au build : une erreur de saisie fait échouer le build plutôt que de publier une fiche cassée. */
function validate(list: Garage[]): Garage[] {
  const ids = new Set<string>();
  const slugs = new Set<string>();
  for (const g of list) {
    const where = `Garage « ${g.name} » (${g.id})`;
    if (ids.has(g.id)) throw new Error(`${where} : id en double`);
    if (slugs.has(g.slug)) throw new Error(`${where} : slug en double`);
    ids.add(g.id);
    slugs.add(g.slug);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(g.slug)) throw new Error(`${where} : slug invalide`);
    if (!communeBySlug(g.commune)) throw new Error(`${where} : commune inconnue « ${g.commune} »`);
    if (!/^11\d{3}$/.test(g.postalCode)) throw new Error(`${where} : code postal hors Aude (11xxx)`);
    if (g.services.length === 0) throw new Error(`${where} : au moins un service est requis`);
    for (const s of g.services) if (!serviceBySlug(s)) throw new Error(`${where} : service inconnu « ${s} »`);
    if (g.phone && !/^0\d{9}$/.test(g.phone)) throw new Error(`${where} : téléphone attendu au format 0XXXXXXXXX`);
    if (g.website && !/^https?:\/\//.test(g.website)) throw new Error(`${where} : site web doit commencer par http(s)://`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(g.lastVerifiedAt)) throw new Error(`${where} : lastVerifiedAt attendu AAAA-MM-JJ`);
  }
  return list;
}

const RANK: Record<ListingType, number> = { sponsored: 0, featured: 1, free: 2 };

/** Tri : sponsorisés, mis en avant, puis ordre alphabétique. Le type reste affiché sur chaque carte. */
export const garages: Garage[] = validate([...rawGarages]).sort(
  (a, b) => RANK[a.listingType] - RANK[b.listingType] || a.name.localeCompare(b.name, 'fr'),
);

export const hasDemoData = garages.some((g) => g.isDemo);

export const garageBySlug = (slug: string) => garages.find((g) => g.slug === slug);
export const garagesInCommune = (slug: string) => garages.filter((g) => g.commune === slug);
export const garagesWithService = (slug: string) => garages.filter((g) => g.services.includes(slug));

/** Communes/services réellement présents dans l'annuaire (évite les pages vides). */
export const activeCommunes = communes.filter((c) => garagesInCommune(c.slug).length > 0);
export const activeServices = services.filter((s) => garagesWithService(s.slug).length > 0);

export const communeName = (slug: string) => communeBySlug(slug)?.name ?? slug;
export const serviceName = (slug: string) => serviceBySlug(slug)?.name ?? slug;

/** 0465710001 → 04 65 71 00 01 */
export const formatPhone = (p: string) => p.replace(/(\d{2})(?=\d)/g, '$1 ').trim();
export const telHref = (p: string) => `tel:+33${p.slice(1)}`;

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const DAYS: { key: DayKey; label: string }[] = [
  { key: 'lun', label: 'Lundi' },
  { key: 'mar', label: 'Mardi' },
  { key: 'mer', label: 'Mercredi' },
  { key: 'jeu', label: 'Jeudi' },
  { key: 'ven', label: 'Vendredi' },
  { key: 'sam', label: 'Samedi' },
  { key: 'dim', label: 'Dimanche' },
];

export const LISTING_LABEL: Record<ListingType, string | null> = {
  free: null,
  featured: 'Mise en avant',
  sponsored: 'Sponsorisé',
};

export const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`;

/** Lien d'itinéraire (ouvre la carte de l'utilisateur, aucune donnée envoyée au chargement). */
export const directionsHref = (g: Garage) =>
  `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${g.address}, ${g.postalCode} ${communeName(g.commune)}`)}`;
