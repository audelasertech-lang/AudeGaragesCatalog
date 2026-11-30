#!/usr/bin/env node
/**
 * Importe data/garages_import.csv → src/data/garages.real.json
 * Usage : node scripts/import-garages.mjs [fichier.csv]
 * Rien n'est inventé : une ligne invalide est rejetée avec la raison (voir le rapport affiché).
 * Quand garages.real.json n'est pas vide, les fiches fictives de démonstration ne sont plus utilisées.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const file = process.argv[2] ?? 'data/garages_import.csv';
const SERVICES = ['entretien-revision', 'vidange', 'pneumatiques', 'freinage', 'diagnostic', 'climatisation', 'carrosserie', 'distribution-embrayage', 'batterie-electricite'];
const SOURCE_LABELS = {
  sirene: 'Annuaire officiel des entreprises (SIRENE)',
  site_officiel: 'Site officiel du garage',
  declaration_garage: 'Déclaré par le garage',
  autre_officielle: 'Source officielle publique',
};
const DAYS = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

function parseCsv(text) {
  const rows = []; let row = [], cell = '', q = false;
  text = text.replace(/^﻿/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim() !== ''));
}

const communesSrc = readFileSync('src/data/communes.ts', 'utf8');
const knownCommunes = new Set([...communesSrc.matchAll(/slug:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]));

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
  if (status === 'a_verifier') return pending.push([n, name]);
  if (status) return rejected.push([n, name, `statut inconnu « ${status} »`]);
  const commune = slugify(get('commune_name'));
  if (!commune) errs.push('commune manquante');
  const postalCode = get('postal_code');
  if (!/^11\d{3}$/.test(postalCode)) errs.push('code postal hors Aude');
  const address = get('address');
  if (!address) errs.push('adresse manquante');
  const phoneRaw = get('phone').replace(/[\s.\-]/g, '').replace(/^\+33/, '0');
  let phone; if (phoneRaw) { if (/^0\d{9}$/.test(phoneRaw)) phone = phoneRaw; else errs.push(`téléphone invalide « ${get('phone')} »`); }
  const website = get('website');
  if (website && !/^https?:\/\//.test(website)) errs.push('site web : http(s):// requis');
  const services = get('services').split('|').map((s) => s.trim()).filter(Boolean);
  if (!services.length) errs.push('aucun service');
  for (const s of services) if (!SERVICES.includes(s)) errs.push(`service inconnu « ${s} »`);
  const st = get('source_type');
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
  if (!knownCommunes.has(commune)) newCommunes.set(commune, { name: get('commune_name'), postalCode });

  const g = { id, name, slug, commune, address, postalCode, ...(phone && { phone }), ...(website && { website }), services, ...(openingHours && { openingHours }), ...(description && { description }),
    source: SOURCE_LABELS[st], lastVerifiedAt: date, listingType: 'free', ...(siret && { siret }) };
  const pu = get('photo_url');
  if (pu) g.photoCandidate = { url: pu, ...(get('photo_page_url') && { pageUrl: get('photo_page_url') }), ...(get('photo_license') && { license: get('photo_license') }), ...(get('photo_credit') && { credit: get('photo_credit') }), status: ['libre', 'autorisation_a_demander', 'a_verifier'].includes(get('photo_status')) ? get('photo_status') : 'a_verifier' };
  out.push(g);
});

writeFileSync('src/data/garages.real.json', JSON.stringify(out, null, 2) + '\n');
console.log(`✔ ${out.length} fiches importées → src/data/garages.real.json`);
if (pending.length) console.log(`⏳ ${pending.length} lignes « a_verifier » NON publiées (à confirmer sur le site officiel / par le garage, puis vider la colonne status) : ${pending.map(([, nm]) => nm).join(', ')}`);
if (rejected.length) { console.log(`✘ ${rejected.length} lignes rejetées :`); rejected.forEach(([n, nm, why]) => console.log(`  ligne ${n} (${nm || '—'}) : ${why}`)); }
if (newCommunes.size) { console.log(`⚠ Communes à ajouter dans src/data/communes.ts (le build échouera sinon) :`); for (const [s, c] of newCommunes) console.log(`  ${s} — ${c.name} (${c.postalCode})`); }
const wp = out.filter((g) => g.photoCandidate).length; console.log(`ℹ ${wp} photos candidates (non publiées : à vérifier / autoriser, puis voir docs/PHOTOS.md)`);
