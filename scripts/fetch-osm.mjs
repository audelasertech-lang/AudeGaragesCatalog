#!/usr/bin/env node
/**
 * Exporte les garages de l'Aude depuis OpenStreetMap (extrait publié sur data.gouv.fr) et les rapproche des fiches existantes.
 * Ne modifie NI data/garages_import.csv NI le site : les résultats sont à relire dans data/osm/.
 *   raw.json        objets « garage » extraits
 *   candidats.csv   objets OSM rapprochés d'une fiche (match = sur | probable | meme_lieu)
 *   sans_fiche.csv  objets OSM sans fiche correspondante
 *   rapport.md      bilan chiffré
 * Données © les contributeurs d'OpenStreetMap, licence ODbL : attribution obligatoire si publiées.
 * Usage : node scripts/fetch-osm.mjs   (OSM_CSV=fichier.csv et OSM_OUT=dossier pour les tests)
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { parseCsv, toObjects, stringifyCsv } from './csv.mjs';

const OUT = process.env.OSM_OUT ?? 'data/osm';
// Extrait « magasins » d'OpenStreetMap publié sur data.gouv.fr (France entière, CSV, points en Web Mercator).
const CSV_URL = 'https://www.data.gouv.fr/api/1/datasets/r/e13a005c-81e8-427d-a31e-d15b0db6eb57';
// Colonnes reprises ; le reste (dont les e-mails) n'est pas conservé.
const KEEP = { shop: 'shop', name: 'name', short_name: 'short_name', alt_name: 'alt_name', operator: 'operator', brand: 'brand', opening_hours: 'opening_hours', 'ref-FR-SIRET': 'ref:FR:SIRET', website: 'website', 'contact-website': 'contact:website', phone: 'phone', 'contact-phone': 'contact:phone', 'addr-housenumber': 'addr:housenumber', 'addr-street': 'addr:street', 'addr-city': 'addr:city', 'addr-postcode': 'addr:postcode' };
const R = 6378137, DEG = 180 / Math.PI;

async function fetchText() {
  if (process.env.OSM_CSV) return readFileSync(process.env.OSM_CSV, 'utf8');
  const res = await fetch(CSV_URL, { headers: { 'user-agent': 'garage-aude-data/1.0' }, signal: AbortSignal.timeout(600_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} pour ${CSV_URL}`);
  return res.text();
}

/**
 * Garages du département 11. Le fichier n'a pas de colonne département : on garde les codes postaux 11xxx et,
 * à défaut de code postal, les points à moins de 3 km d'une fiche connue.
 */
async function download(known) {
  const { header, items } = toObjects(parseCsv(await fetchText()));
  for (const c of ['osm_id', 'osm_type', 'shop', 'name', 'the_geom', 'addr-postcode'])
    if (!header.includes(c)) throw new Error(`Colonne absente du fichier : ${c}`);
  const elements = [];
  let newest = '';
  for (const r of items) {
    if (!/(^|;)\s*(car_repair|tyres)\s*(;|$)/.test(r.shop)) continue;
    const m = /^POINT \((-?[\d.]+) (-?[\d.]+)\)$/.exec(r.the_geom);
    if (!m) continue;
    const lon = +((m[1] / R) * DEG).toFixed(6), lat = +((2 * Math.atan(Math.exp(m[2] / R)) - Math.PI / 2) * DEG).toFixed(6);
    const cp = r['addr-postcode'];
    if (cp ? !/^11\d{3}$/.test(cp) : !known.some((p) => metres(p, [lat, lon]) <= 3000)) continue;
    const tags = Object.fromEntries(Object.entries(KEEP).filter(([k]) => r[k]).map(([k, t]) => [t, r[k]]));
    if (r.osm_timestamp > newest) newest = r.osm_timestamp;
    elements.push({ type: r.osm_type, id: Math.abs(Number(r.osm_id)), lat, lon, tags });
  }
  if (!elements.length) throw new Error('Aucun garage trouvé dans le fichier.');
  return { source: CSV_URL, newest, elements };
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

const coords = JSON.parse(readFileSync('src/data/coords.json', 'utf8'));
const data = await download(Object.values(coords).filter((c) => c[2] === 0).map((c) => [c[0], c[1]]));
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/raw.json`, JSON.stringify(data, null, 1) + '\n');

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

Données © les contributeurs d'OpenStreetMap (ODbL), extrait publié sur data.gouv.fr. Modification OSM la plus récente : ${data.newest.slice(0, 10)}. Rien n'a été publié.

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
