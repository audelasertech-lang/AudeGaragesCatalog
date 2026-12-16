#!/usr/bin/env node
/**
 * Applique des garages VÉRIFIÉS sur leur site officiel à data/garages_import.csv.
 * Usage : node scripts/apply-verified.mjs data/verified/2026-12-06.json
 * Le JSON est un tableau d'objets : { siret?, name, website, phone, services: ["carrosserie",…], opening_hours?, description,
 *   // pour une nouvelle ligne (sans siret connu) : commune_name, postal_code, address }
 * - siret connu dans le CSV → la ligne est mise à jour ; sinon une nouvelle ligne est ajoutée.
 * - status vide = publiable. source_type=site_officiel, source_url=website, last_verified_at=aujourd'hui.
 * Puis : node scripts/import-garages.mjs --preview && npm run build
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { parseCsv, toObjects, stringifyCsv } from './csv.mjs';

const file = process.argv[2];
if (!file) { console.error('Usage : node scripts/apply-verified.mjs <fichier.json>'); process.exit(1); }
const today = new Date().toISOString().slice(0, 10);
const SERVICES = new Set(['entretien-revision', 'vidange', 'pneumatiques', 'freinage', 'diagnostic', 'climatisation', 'carrosserie', 'distribution-embrayage', 'batterie-electricite']);
const m = toObjects(parseCsv(readFileSync('data/garages_import.csv', 'utf8')));
const blank = Object.fromEntries(m.header.map((h) => [h, '']));
let upd = 0, added = 0;
for (const v of JSON.parse(readFileSync(file, 'utf8'))) {
  const services = Array.isArray(v.services) ? v.services : String(v.services ?? '').split('|').filter(Boolean);
  const bad = services.filter((s) => !SERVICES.has(s));
  if (bad.length) throw new Error(`${v.name} : services inconnus ${bad}`);
  if (!v.website || !v.phone && !v.website) throw new Error(`${v.name} : site officiel requis`);
  const patch = { name: v.name, phone: v.phone ?? '', website: v.website, services: services.join('|'), opening_hours: v.opening_hours ?? '', description: v.description ?? '',
    source_type: v.source_type ?? 'site_officiel', source_url: v.website, last_verified_at: today, confidence: 'high', status: '' };
  const row = v.siret && m.items.find((r) => r.siret === v.siret);
  if (row) { Object.assign(row, patch, { notes: `Vérifié sur le site officiel le ${today} (adresse identique à SIRENE).` }); upd++; }
  else {
    for (const k of ['commune_name', 'postal_code', 'address']) if (!v[k]) throw new Error(`${v.name} : ${k} requis pour une nouvelle ligne`);
    m.items.push({ ...blank, ...patch, siret: v.siret ?? '', commune_name: v.commune_name, postal_code: v.postal_code, address: v.address, notes: `Vérifié sur le site officiel le ${today}. SIRET à rattacher.` }); added++;
  }
}
writeFileSync('data/garages_import.csv', stringifyCsv(m.header, m.items));
console.log(`✔ ${upd} lignes mises à jour, ${added} ajoutées.`);
