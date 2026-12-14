#!/usr/bin/env node
/**
 * Exporte les garages de l'Aude depuis OpenStreetMap (extrait Geofabrik + osmium) et les rapproche des fiches existantes.
 * Ne modifie NI data/garages_import.csv NI le site : les résultats sont à relire dans data/osm/.
 *   raw.json        objets « garage » extraits
 *   candidats.csv   objets OSM rapprochés d'une fiche (match = sur | probable | meme_lieu)
 *   sans_fiche.csv  objets OSM sans fiche correspondante
 *   rapport.md      bilan chiffré
 * Données © les contributeurs d'OpenStreetMap, licence ODbL : attribution obligatoire si publiées.
 * Usage : node scripts/fetch-osm.mjs   (nécessite osmium-tool et curl ; OSM_PBF, OSM_FILE, OSM_OUT pour les tests)
 */
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseCsv, toObjects, stringifyCsv } from './csv.mjs';

const OUT = process.env.OSM_OUT ?? 'data/osm';
// Extrait quotidien de Geofabrik (les serveurs publics Overpass refusent souvent les requêtes venant de GitHub Actions).
const PBF_URL = 'https://download.geofabrik.de/europe/france/languedoc-roussillon-latest.osm.pbf';
const osmium = (...args) => execFileSync('osmium', args, { stdio: ['ignore', 'inherit', 'inherit'] });

/** Télécharge la région, découpe le département 11 et renvoie les objets « garage » avec leur centre. */
async function download() {
  if (process.env.OSM_FILE) return JSON.parse(readFileSync(process.env.OSM_FILE, 'utf8'));
  const tmp = mkdtempSync(join(tmpdir(), 'osm-'));
  const at = (name) => join(tmp, name);
  let pbf = process.env.OSM_PBF;
  if (!pbf) {
    pbf = at('region.osm.pbf');
    execFileSync('curl', ['-fL', '--retry', '4', '--retry-delay', '20', '--retry-all-errors', '-A', 'garage-aude-data/1.0', '-o', pbf, PBF_URL], { stdio: 'inherit' });
  }
  // Limite officielle du département (relation admin_level=6, ref:INSEE=11).
  osmium('tags-filter', pbf, 'r/ref:INSEE=11', '-o', at('insee.osm.pbf'));
  osmium('tags-filter', at('insee.osm.pbf'), 'r/admin_level=6', '-o', at('limite.osm'));
  osmium('extract', '-s', 'smart', '-p', at('limite.osm'), pbf, '-o', at('aude.osm.pbf'));
  osmium('tags-filter', at('aude.osm.pbf'), 'nwr/shop=car_repair,tyres,car', '-o', at('garages.osm.pbf'));
  osmium('export', '-a', 'type,id', at('garages.osm.pbf'), '-o', at('garages.geojson'));

  const elements = new Map();
  for (const { geometry, properties } of JSON.parse(readFileSync(at('garages.geojson'), 'utf8')).features) {
    const { '@type': type, '@id': id, ...tags } = properties;
    const wanted = ['car_repair', 'tyres'].includes(tags.shop) || (tags.shop === 'car' && tags['service:vehicle:car_repair'] === 'yes');
    if (!wanted) continue;
    const points = [geometry.coordinates].flat(Infinity);
    const xs = points.filter((_, i) => i % 2 === 0), ys = points.filter((_, i) => i % 2 === 1);
    const mid = (v) => (Math.min(...v) + Math.max(...v)) / 2;
    elements.set(`${type}/${id}`, { type, id, lat: +mid(ys).toFixed(6), lon: +mid(xs).toFixed(6), tags });
  }
  rmSync(tmp, { recursive: true, force: true });
  if (!elements.size) throw new Error('Aucun garage trouvé : limite du département ou fichier à vérifier.');
  return { source: PBF_URL, elements: [...elements.values()] };
}

// Mots trop courants pour identifier un garage à eux seuls.
const GENERIC = new Set(['garage', 'auto', 'autos', 'automobile', 'automobiles', 'carrosserie', 'mecanique', 'pneu', 'pneus', 'service', 'services', 'sarl', 'eurl', 'sas', 'sasu', 'ets', 'etablissements', 'societe', 'entreprise', 'atelier', 'centre', 'et', 'fils', 'freres', 'de', 'du', 'des', 'la', 'le', 'les', 'l', 'd', '11', 'aude']);
const norm = (s = '') => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const tokens = (s) => new Set(norm(s).split(' ').filter((w) => w && !GENERIC.has(w)));
function similarity(a, b) {
  if (norm(a) && norm(a) === norm(b)) return 1;
  const x = tokens(a), y = tokens(b);
  if (!x.size || !y.size) return 0;
  return [...x].filter((w) => y.has(w)).length / Math.max(x.size, y.size);
}
function metres(a, b) {
  const rad = Math.PI / 180;
  const x = (b[1] - a[1]) * rad * Math.cos(((a[0] + b[0]) / 2) * rad), y = (b[0] - a[0]) * rad;
  return Math.round(Math.hypot(x, y) * 6371000);
}
const phone = (t) => {
  const raw = (t.phone ?? t['contact:phone'] ?? t['contact:mobile'] ?? '').split(';')[0];
  const p = raw.replace(/[^\d+]/g, '').replace(/^(\+33|0033)0?/, '0');
  return /^0\d{9}$/.test(p) ? p : '';
};

const data = await download();
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/raw.json`, JSON.stringify(data, null, 1) + '\n');

const coords = JSON.parse(readFileSync('src/data/coords.json', 'utf8'));
// Les lignes « exclure » (dont les noms de personnes) ne sont jamais rapprochées.
const fiches = toObjects(parseCsv(readFileSync('data/garages_import.csv', 'utf8'))).items
  .filter((r) => r.status !== 'exclure')
  .map((r) => { const c = coords[`g-${r.siret}`]; return { ...r, pos: c && c[2] === 0 ? [c[0], c[1]] : null }; });

const osm = data.elements.map((e) => {
  const t = e.tags ?? {};
  const lat = e.lat ?? e.center?.lat, lon = e.lon ?? e.center?.lon;
  return {
    osm_url: `https://www.openstreetmap.org/${e.type}/${e.id}`,
    osm_name: t.name ?? t.brand ?? '',
    osm_city: t['addr:city'] ?? '',
    osm_address: [t['addr:housenumber'], t['addr:street']].filter(Boolean).join(' '),
    phone: phone(t),
    website: t.website ?? t['contact:website'] ?? '',
    opening_hours_osm: t.opening_hours ?? '',
    siret_osm: (t['ref:FR:SIRET'] ?? '').replace(/\s/g, ''),
    pos: lat != null ? [lat, lon] : null,
    names: [t.name, t.brand, t.operator, t.old_name, t.alt_name].filter(Boolean),
  };
});

const pairs = [];
for (const o of osm) for (const f of fiches) {
  const d = o.pos && f.pos ? metres(o.pos, f.pos) : null;
  const sim = Math.max(0, ...o.names.map((n) => similarity(n, f.name)));
  const sameCity = o.osm_city && norm(o.osm_city) === norm(f.commune_name);
  let match = '';
  if (o.siret_osm && o.siret_osm === f.siret) match = 'sur';
  else if (sim === 1 && d !== null && d <= 300) match = 'sur';
  else if (sim >= 0.5 && d !== null && d <= 1500) match = 'probable';
  else if (sim === 1 && d === null && sameCity) match = 'probable';
  else if (d !== null && d <= 40) match = 'meme_lieu';
  if (match) pairs.push({ o, f, match, sim, d });
}
const RANK = { sur: 0, probable: 1, meme_lieu: 2 };
pairs.sort((a, b) => RANK[a.match] - RANK[b.match] || b.sim - a.sim || (a.d ?? 1e9) - (b.d ?? 1e9));

const usedO = new Set(), usedF = new Set(), rows = [];
for (const p of pairs) {
  if (usedO.has(p.o) || usedF.has(p.f)) continue;
  usedO.add(p.o); usedF.add(p.f);
  rows.push({ ...p.o, match: p.match, distance_m: p.d ?? '', siret: p.f.siret, fiche_name: p.f.name, commune_name: p.f.commune_name, address: p.f.address, deja_verifiee: p.f.status === '' ? 'oui' : '' });
}
const rest = osm.filter((o) => !usedO.has(o));

writeFileSync(`${OUT}/candidats.csv`, stringifyCsv(['match', 'distance_m', 'deja_verifiee', 'siret', 'fiche_name', 'osm_name', 'commune_name', 'address', 'osm_address', 'phone', 'website', 'opening_hours_osm', 'osm_url'], rows));
writeFileSync(`${OUT}/sans_fiche.csv`, stringifyCsv(['osm_name', 'osm_city', 'osm_address', 'phone', 'website', 'opening_hours_osm', 'osm_url'], rest));

const count = (list, k) => list.filter((x) => x[k]).length;
const by = (m) => rows.filter((r) => r.match === m);
const fresh = rows.filter((r) => !r.deja_verifiee && r.match !== 'meme_lieu');
const report = `# Export OpenStreetMap, Aude (${new Date().toISOString().slice(0, 10)})

Données © les contributeurs d'OpenStreetMap (ODbL). Rien n'a été publié.

| Ensemble | Objets | Téléphone | Site | Horaires |
|---|---|---|---|---|
| Tous les objets OSM | ${osm.length} | ${count(osm, 'phone')} | ${count(osm, 'website')} | ${count(osm, 'opening_hours_osm')} |
| Rapprochement sûr | ${by('sur').length} | ${count(by('sur'), 'phone')} | ${count(by('sur'), 'website')} | ${count(by('sur'), 'opening_hours_osm')} |
| Rapprochement probable | ${by('probable').length} | ${count(by('probable'), 'phone')} | ${count(by('probable'), 'website')} | ${count(by('probable'), 'opening_hours_osm')} |
| Même lieu, autre nom | ${by('meme_lieu').length} | ${count(by('meme_lieu'), 'phone')} | ${count(by('meme_lieu'), 'website')} | ${count(by('meme_lieu'), 'opening_hours_osm')} |
| Sans fiche | ${rest.length} | ${count(rest, 'phone')} | ${count(rest, 'website')} | ${count(rest, 'opening_hours_osm')} |

Fiches non vérifiées (sûr ou probable) gagnant un téléphone ou un site : ${fresh.filter((r) => r.phone || r.website).length}
`;
writeFileSync(`${OUT}/rapport.md`, report);
console.log(report);
