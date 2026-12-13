#!/usr/bin/env node
/**
 * Coordonnées des fiches pour la carte → src/data/coords.json : { id: [lat, lon, approx] }.
 * Source : positions des établissements dans les exports SIRENE (data/sirene/raw-*.json, Licence Ouverte).
 * Une fiche sans position reçoit le point médian des autres fiches de sa commune (approx = 1).
 * À relancer après chaque import : node scripts/build-coords.mjs
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const bySiret = new Map();
for (const f of readdirSync('data/sirene').filter((n) => n.endsWith('.json')))
  for (const r of JSON.parse(readFileSync(`data/sirene/${f}`, 'utf8')))
    for (const e of r.matching_etablissements ?? []) {
      const lat = Number(e.latitude), lon = Number(e.longitude);
      if (lat > 42.6 && lat < 43.5 && lon > 1.6 && lon < 3.3) bySiret.set(e.siret, [+lat.toFixed(5), +lon.toFixed(5)]);
    }

const garages = JSON.parse(readFileSync('src/data/garages.real.json', 'utf8'));
const out = {}, byCommune = {}, missing = [];
for (const g of garages) {
  const p = bySiret.get(g.siret);
  if (p) { out[g.id] = [...p, 0]; (byCommune[g.commune] ??= []).push(p); }
  else missing.push(g);
}
const median = (a) => a.sort((x, y) => x - y)[Math.floor(a.length / 2)];
let approx = 0;
for (const g of missing) {
  const pts = byCommune[g.commune];
  if (pts) { out[g.id] = [median(pts.map((p) => p[0])), median(pts.map((p) => p[1])), 1]; approx++; }
}
writeFileSync('src/data/coords.json', JSON.stringify(out) + '\n');
console.log(`✔ ${Object.keys(out).length}/${garages.length} fiches positionnées (dont ${approx} au niveau de la commune)`);
