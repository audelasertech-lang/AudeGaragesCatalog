#!/usr/bin/env node
/**
 * Importe data/garages_import.csv → src/data/garages.real.json
 * Usage : node scripts/import-garages.mjs [fichier.csv]
 * Rien n'est inventé : une ligne invalide est rejetée avec la raison (voir le rapport affiché).
 * Quand garages.real.json n'est pas vide, les fiches fictives de démonstration ne sont plus utilisées.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parseCsv } from './csv.mjs';

const args = process.argv.slice(2);
// --preview : publie AUSSI les lignes « a_verifier » (données administratives SIRENE), marquées unverified, sans services affichés.
// Réservé à la prévisualisation interne : le site reste en noindex tant qu'une fiche non vérifiée est présente.
const PREVIEW = args.includes('--preview');
const file = args.find((a) => !a.startsWith('--')) ?? 'data/garages_import.csv';
const SERVICES = ['entretien-revision', 'vidange', 'pneumatiques', 'freinage', 'diagnostic', 'climatisation', 'carrosserie', 'distribution-embrayage', 'batterie-electricite'];
const SOURCE_LABELS = {
  sirene: 'Annuaire officiel des entreprises (SIRENE)',
  site_officiel: 'Site officiel du garage',
  page_reseau: 'Page officielle du réseau',
  acceslibre: 'ACCESLIBRE (données ouvertes, non vérifiées)',
  declaration_garage: 'Déclaré par le garage',
  autre_officielle: 'Source officielle publique',
};
const AGGREGATORS = /(pagesjaunes|118000|118712|mappy|idgarages|vroomly|allopneus|autoscout24|justacote|bottin|bonial|tiendeo|leboncoin|pappers|societe\.com|facebook|google\.[a-z.]+\/maps|goo\.gl|trouver-ouvert|au-magasin|promocatalogues|avis-verifies|custplace|groupon|michelin\.[a-z]+\/auto\/dealer|yelp|tripadvisor)/i;
const DAYS = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const communesSrc = readFileSync('src/data/communes.ts', 'utf8');
const knownCommunes = new Set([...communesSrc.matchAll(/slug:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]));
// Référentiel officiel des communes de l'Aude (noms avec accents) : data/communes_aude.json
const looseKey = (x) => slugify(x).replace(/-/g, '');
const refCommunes = new Map(JSON.parse(readFileSync('data/communes_aude.json', 'utf8')).map((c) => [looseKey(c.name), c]));

const [header, ...lines] = parseCsv(readFileSync(file, 'utf8'));
const col = Object.fromEntries(header.map((h, i) => [h.trim(), i]));
for (const need of ['name', 'commune_name', 'postal_code', 'address', 'services', 'source_type', 'source_url', 'last_verified_at'])
  if (!(need in col)) { console.error(`Colonne obligatoire absente : ${need}`); process.exit(1); }

const out = [], rejected = [], pending = [], newCommunes = new Map(), ids = new Set(), slugs = new Set(), sirets = new Set();
lines.forEach((r, idx) => {
  const get = (k) => (k in col ? (r[col[k]] ?? '').trim() : '');
  const n = idx + 2; const errs = [];
  const name = get('name');
  if (!name) errs.push('nom manquant');
  const status = get('status').toLowerCase();
  if (status === 'exclure') return rejected.push([n, name, 'marquée « exclure » par la collecte']);
  // Seules les lignes au statut vide sont publiables. « a_verifier » reste dans le CSV (base de travail) en attendant une confirmation.
  const unverified = status === 'a_verifier';
  if (unverified && !PREVIEW) return pending.push([n, name]);
  if (status && !unverified) return rejected.push([n, name, `statut inconnu « ${status} »`]);
  const ref = refCommunes.get(looseKey(get('commune_name')));
  const commune = slugify(ref ? ref.name : get('commune_name'));
  if (!commune) errs.push('commune manquante');
  const postalCode = get('postal_code');
  if (!/^11\d{3}$/.test(postalCode)) errs.push('code postal hors Aude');
  const address = get('address');
  if (!address) errs.push('adresse manquante');
  const phoneRaw = get('phone').replace(/[\s.\-]/g, '').replace(/^\+33/, '0');
  let phone; if (phoneRaw) { if (/^0\d{9}$/.test(phoneRaw)) phone = phoneRaw; else errs.push(`téléphone invalide « ${get('phone')} »`); }
  const website = get('website');
  if (website && !/^https?:\/\//.test(website)) errs.push('site web : http(s):// requis');
  // Politique : jamais de lien vers un annuaire ou comparateur de garages (uniquement site du garage ou de son réseau).
  if (website && AGGREGATORS.test(website)) errs.push('site web : annuaire/agrégateur interdit');
  // Fiche non vérifiée : les services déduits du code NAF ne sont pas affichés (rien n'est affirmé sans source).
  const services = unverified ? [] : get('services').split('|').map((s) => s.trim()).filter(Boolean);
  if (!services.length && !unverified) errs.push('aucun service');
  for (const s of services) if (!SERVICES.includes(s)) errs.push(`service inconnu « ${s} »`);
  const st = unverified ? (get('source_type') === 'acceslibre' ? 'acceslibre' : 'sirene') : get('source_type');
  if (!SOURCE_LABELS[st]) errs.push(`source_type inconnu « ${st} »`);
  if (!/^https?:\/\//.test(get('source_url'))) errs.push('source_url manquante');
  const date = get('last_verified_at');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errs.push('last_verified_at AAAA-MM-JJ');
  const siret = get('siret').replace(/\s/g, '');
  if (siret && !/^\d{14}$/.test(siret)) errs.push('SIRET invalide');
  if (siret && sirets.has(siret)) errs.push('doublon SIRET');
  let openingHours;
  const oh = get('opening_hours');
  if (oh) {
    openingHours = {};
    for (const part of oh.split(';').map((x) => x.trim()).filter(Boolean)) {
      const [d, v] = part.split('=').map((x) => x.trim());
      if (!DAYS.includes(d) || !v) { errs.push(`horaires invalides « ${part} »`); break; }
      openingHours[d] = v === 'ferme' ? 'ferme' : v.split(',').map((x) => x.trim().replace('-', '–'));
    }
  }
  const description = get('description');
  if (description.length > 240) errs.push('description > 240 caractères');
  if (errs.length) return rejected.push([n, name, errs.join(' ; ')]);

  let slug = get('slug') || slugify(`${name}-${get('commune_name')}`);
  if (slugs.has(slug)) slug += `-${postalCode}`;
  if (slugs.has(slug)) slug += `-${createHash('sha1').update(address).digest('hex').slice(0, 4)}`;
  const id = siret ? `g-${siret}` : `g-${slug}`;
  if (ids.has(id)) return rejected.push([n, name, 'doublon id']);
  ids.add(id); slugs.add(slug); if (siret) sirets.add(siret);
  if (!knownCommunes.has(commune)) newCommunes.set(commune, { name: ref ? ref.name : get('commune_name'), postalCode });

  const g = { id, name, slug, commune, address, postalCode, ...(phone && { phone }), ...(website && { website }), services, ...(openingHours && { openingHours }), ...(description && { description }),
    source: SOURCE_LABELS[st], lastVerifiedAt: date, listingType: 'free', ...(siret && { siret }), ...(unverified && { unverified: true }) };
  const pu = get('photo_url');
  if (pu) g.photoCandidate = { url: pu, ...(get('photo_page_url') && { pageUrl: get('photo_page_url') }), ...(get('photo_license') && { license: get('photo_license') }), ...(get('photo_credit') && { credit: get('photo_credit') }), status: ['libre', 'autorisation_a_demander', 'a_verifier'].includes(get('photo_status')) ? get('photo_status') : 'a_verifier' };
  out.push(g);
});

// Communes absentes de communes.ts : générées (nom officiel + codes postaux), sans texte éditorial inventé.
const generated = [...newCommunes].map(([slug, c]) => ({ slug, name: c.name, postalCodes: [...new Set(out.filter((g) => g.commune === slug).map((g) => g.postalCode))].sort() }));
generated.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
writeFileSync('src/data/communes.generated.json', JSON.stringify(generated, null, 2) + '\n');
writeFileSync('src/data/garages.real.json', JSON.stringify(out, null, 2) + '\n');
console.log(`✔ ${out.length} fiches importées → src/data/garages.real.json`);
if (pending.length) console.log(`⏳ ${pending.length} lignes « a_verifier » NON publiées (à confirmer sur le site officiel / par le garage, puis vider la colonne status), ex. : ${pending.slice(0, 5).map(([, nm]) => nm).join(', ')}…`);
if (rejected.length) { console.log(`✘ ${rejected.length} lignes rejetées :`); rejected.slice(0, 15).forEach(([n, nm, why]) => console.log(`  ligne ${n} (${nm || '—'}) : ${why}`)); if (rejected.length > 15) console.log(`  … et ${rejected.length - 15} autres`); }
if (newCommunes.size) console.log(`ℹ ${newCommunes.size} communes générées automatiquement → src/data/communes.generated.json (sans texte éditorial ; à enrichir dans communes.ts).`);
const wp = out.filter((g) => g.photoCandidate).length; console.log(`ℹ ${wp} photos candidates (non publiées : à vérifier / autoriser, puis voir docs/PHOTOS.md)`);
