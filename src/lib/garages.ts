import { existsSync } from 'node:fs';
import { join } from 'node:path';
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
    if (g.services.length === 0 && !g.unverified) throw new Error(`${where} : au moins un service est requis`);
    for (const s of g.services) if (!serviceBySlug(s)) throw new Error(`${where} : service inconnu « ${s} »`);
    if (g.phone && !/^0\d{9}$/.test(g.phone)) throw new Error(`${where} : téléphone attendu au format 0XXXXXXXXX`);
    if (g.website && !/^https?:\/\//.test(g.website)) throw new Error(`${where} : site web doit commencer par http(s)://`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(g.lastVerifiedAt)) throw new Error(`${where} : lastVerifiedAt attendu AAAA-MM-JJ`);
  }
  return list;
}

const PHOTO_EXT = ['webp', 'jpg', 'jpeg', 'png', 'avif'];

/** Associe automatiquement public/garages/<slug>.<ext> à la fiche si aucune photo n'est déclarée ; contrôle les fichiers déclarés. */
function withImages(list: Garage[]): Garage[] {
  return list.map((g) => {
    if (g.image) {
      if (!/^\/garages\/[a-z0-9-]+\.(webp|jpe?g|png|avif)$/.test(g.image.src)) throw new Error(`Garage « ${g.name} » : image.src doit être de la forme /garages/<slug>.webp`);
      if (!existsSync(join(process.cwd(), 'public', g.image.src))) throw new Error(`Garage « ${g.name} » : fichier photo introuvable (public${g.image.src})`);
      return g;
    }
    const ext = PHOTO_EXT.find((e) => existsSync(join(process.cwd(), 'public', 'garages', `${g.slug}.${e}`)));
    return ext ? { ...g, image: { src: `/garages/${g.slug}.${ext}` } } : g;
  });
}

const RANK: Record<ListingType, number> = { sponsored: 0, featured: 1, free: 2 };

/** Tri : sponsorisés, mis en avant, puis ordre alphabétique. Le type reste affiché sur chaque carte. */
export const garages: Garage[] = withImages(validate([...rawGarages])).sort(
  (a, b) => RANK[a.listingType] - RANK[b.listingType] || Number(!!a.unverified) - Number(!!b.unverified) || a.name.localeCompare(b.name, 'fr'),
);

export const hasDemoData = garages.some((g) => g.isDemo);
/** Au moins une fiche non vérifiée (aperçu interne) : bandeau d'avertissement + noindex. */
export const hasUnverified = garages.some((g) => g.unverified);

export const garageBySlug = (slug: string) => garages.find((g) => g.slug === slug);
export const garagesInCommune = (slug: string) => garages.filter((g) => g.commune === slug);
export const garagesWithService = (slug: string) => garages.filter((g) => g.services.includes(slug));

/** Communes/services réellement présents dans l'annuaire (évite les pages vides). */
export const activeCommunes = communes.filter((c) => garagesInCommune(c.slug).length > 0);
/** Les services restent tous visibles : leurs conseils sont utiles même quand aucun garage n'est encore vérifié pour ce service. */
export const activeServices = services;

export const communeName = (slug: string) => communeBySlug(slug)?.name ?? slug;
export const serviceName = (slug: string) => serviceBySlug(slug)?.name ?? slug;

/** 0465710001 → 04 65 71 00 01 */
export const formatPhone = (p: string) => p.replace(/(\d{2})(?=\d)/g, '$1 ').trim();
export const telHref = (p: string) => `tel:+33${p.slice(1)}`;


export const DAYS: DayKey[] = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];


/** Lien d'itinéraire (ouvre la carte de l'utilisateur, aucune donnée envoyée au chargement). */
export const directionsHref = (g: Garage, city = communeName(g.commune)) =>
  `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${g.address}, ${g.postalCode} ${city}`)}`;

/**
 * Score de COMPLÉTUDE des données vérifiées (pas une note de qualité, pas un avis) :
 * téléphone, site, horaires, services renseignés, photo. Les fiches non vérifiées sont exclues.
 */
export const completeness = (g: Garage) =>
  g.unverified || g.isDemo ? 0 : (g.phone ? 1 : 0) + (g.website ? 1 : 0) + (g.openingHours?.length ? 1 : 0) + Math.min(g.services.length, 3) + (g.image ? 2 : 0);
export const mostComplete = (n = 5) =>
  garages.filter((g) => completeness(g) > 0).sort((a, b) => completeness(b) - completeness(a) || a.name.localeCompare(b.name, 'fr')).slice(0, n);
