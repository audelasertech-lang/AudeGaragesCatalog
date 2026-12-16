#!/usr/bin/env node
/**
 * Exporte les garages de l'Aude depuis la base ACCESLIBRE (données ouvertes, Licence Ouverte 2.0, data.gouv.fr)
 * et les rapproche des fiches existantes. Ne modifie NI data/garages_import.csv NI le site :
 *   raw.json        établissements « garage » de l'Aude (sans e-mail)
 *   candidats.csv   établissements rapprochés d'une fiche (match = sur | probable | meme_lieu)
 *   sans_fiche.csv  établissements sans fiche correspondante
 *   rapport.md      bilan chiffré (+ liste des colonnes du fichier source)
 * Source : ACCESLIBRE (acceslibre.beta.gouv.fr), « Licence Ouverte / Open Licence 2.0 » : mention de la source obligatoire.
 * Usage : node scripts/fetch-acceslibre.mjs   (ACCESLIBRE_CSV=fichier.csv et ACCESLIBRE_OUT=dossier pour les tests)
 */
import { readFileSync, writeFileSync, mkdirSync, createReadStream } from 'node:fs';
import { parseCsv, toObjects, stringifyCsv } from './csv.mjs';

const OUT = process.env.ACCESLIBRE_OUT ?? 'data/acceslibre';
const RESOURCE = process.env.ACCESLIBRE_RESOURCE ?? '5b0f44f2-e6ea-4a58-874d-6fe364b40342'; // acceslibre.csv (≈196 Mo)
const CSV_URL = `https://www.data.gouv.fr/api/1/datasets/r/${RESOURCE}`;
const ALIASES = {
  id: ['slug', 'id', 'uuid'], name: ['name', 'nom'], activity: ['activite', 'activité', 'type'],
  postal: ['code_postal', 'postal_code', 'cp'], commune: ['commune', 'ville', 'city'],
  numero: ['numero', 'numéro'], voie: ['voie', 'rue'], lieu_dit: ['lieu_dit'], adresse: ['adresse', 'address'],
  phone: ['telephone', 'téléphone', 'phone'], web: ['site_internet', 'site_web', 'website', 'site'],
  siret: ['siret'], lat: ['latitude', 'lat'], lon: ['longitude', 'lon', 'lng'],
};
// Activités qui nous intéressent (garage, carrosserie, pneus, réparation…). Le contrôle technique et le lavage sont écartés.
const WANTED = /garage|carrosserie|pneu|r[ée]paration auto|m[ée]canique|entretien auto|concession|v[ée]hicule|automobile/i;
const UNWANTED = /contr[oô]le technique|lavage|moto|agricole|auto[- ]?[ée]cole|location|station[- ]service|parking|vente de voitures d'occasion/i;

/** Lecture en flux d'un gros CSV : appelle onRow(tableau) pour chaque ligne (guillemets et sauts de ligne gérés). */
async function streamCsv(source, onRow) {
  let row = [], cell = '', q = false, pendingQuote = false, first = true;
  const feed = (text) => {
    if (first) { text = text.replace(/^﻿/, ''); first = false; }
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (pendingQuote) { pendingQuote = false; if (c === '"') { cell += '"'; continue; } q = false; }
      if (q) { if (c === '"') pendingQuote = true; else cell += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') { if (cell !== '' || row.length) { row.push(cell); onRow(row); } row = []; cell = ''; }
      else cell += c;
    }
  };
  const dec = new TextDecoder('utf-8');
  if (typeof source === 'string') for await (const chunk of createReadStream(source)) feed(dec.decode(chunk, { stream: true }));
  else for await (const chunk of source) feed(dec.decode(chunk, { stream: true }));
  feed(dec.decode());
  if (cell !== '' || row.length) { row.push(cell); onRow(row); }
}

async function download() {
  let source = process.env.ACCESLIBRE_CSV;
  if (!source) {
    const res = await fetch(CSV_URL, { headers: { 'user-agent': 'garage-aude-data/1.0' }, signal: AbortSignal.timeout(900_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status} pour ${CSV_URL}`);
    source = res.body;
  }
  let header = null, col = {}, total = 0;
  const kept = [];
  await streamCsv(source, (r) => {
    if (!header) {
      header = r.map((h) => h.trim());
      const low = header.map((h) => h.toLowerCase());
      for (const [k, names] of Object.entries(ALIASES)) col[k] = low.findIndex((h) => names.includes(h));
      for (const need of ['name', 'postal']) if (col[need] < 0) throw new Error(`Colonne absente (${need}). Colonnes : ${header.join(', ')}`);
      return;
    }
    total++;
    const g = (k) => (col[k] >= 0 ? (r[col[k]] ?? '').trim() : '');
    if (!/^11\d{3}$/.test(g('postal'))) return;
    const act = g('activity');
    if (act && (UNWANTED.test(act) || !WANTED.test(act))) return;
    kept.push({
      id: g('id'), name: g('name'), activity: act, postal_code: g('postal'), commune: g('commune'),
      address: g('adresse') || [g('numero'), g('voie') || g('lieu_dit')].filter(Boolean).join(' '),
      phone: g('phone'), website: g('web'), siret: g('siret').replace(/\s/g, ''),
      lat: g('lat') ? Number(g('lat')) : null, lon: g('lon') ? Number(g('lon')) : null,
    });
  });
  if (!header) throw new Error('Fichier vide.');
  return { source: process.env.ACCESLIBRE_CSV ?? CSV_URL, header, total, elements: kept };
}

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
const frPhone = (raw = '') => {
  const p = raw.split(/[;/]/)[0].replace(/[^\d+]/g, '').replace(/^(\+33|0033)0?/, '0');
  return /^0\d{9}$/.test(p) ? p : '';
};
const streetNo = (a = '') => (/^\s*(\d+)/.exec(a) ?? [])[1] ?? '';
const streetWords = (a = '') => norm(a.replace(/^\s*\d+\s*(bis|ter|b)?\s*/i, ''));

const data = await download();
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/raw.json`, JSON.stringify({ source: data.source, total_rows: data.total, elements: data.elements }, null, 1) + '\n');

const coords = JSON.parse(readFileSync('src/data/coords.json', 'utf8'));
// Les lignes « exclure » (dont les noms de personnes) ne sont jamais rapprochées.
const fiches = toObjects(parseCsv(readFileSync('data/garages_import.csv', 'utf8'))).items
  .filter((r) => r.status !== 'exclure')
  .map((r) => { const c = coords[`g-${r.siret}`]; return { ...r, pos: c && c[2] === 0 ? [c[0], c[1]] : null }; });

const al = data.elements.map((e) => ({ ...e, phone: frPhone(e.phone), pos: e.lat != null && e.lon != null ? [e.lat, e.lon] : null }));

const pairs = [];
for (const o of al) for (const f of fiches) {
  const d = o.pos && f.pos ? metres(o.pos, f.pos) : null;
  const sim = similarity(o.name, f.name);
  const sameCity = o.commune && norm(o.commune) === norm(f.commune_name);
  const sameAddr = streetNo(o.address) && streetNo(o.address) === streetNo(f.address) && streetWords(o.address) && streetWords(o.address) === streetWords(f.address) && sameCity;
  let match = '';
  if (o.siret && o.siret === f.siret) match = 'sur';
  else if (sim === 1 && ((d !== null && d <= 300) || sameAddr)) match = 'sur';
  else if (sameAddr && sim >= 0.34) match = 'sur';
  else if (sim >= 0.5 && d !== null && d <= 1500) match = 'probable';
  else if (sim === 1 && d === null && sameCity) match = 'probable';
  else if (sameAddr || (d !== null && d <= 40)) match = 'meme_lieu';
  if (match) pairs.push({ o, f, match, sim, d });
}
const RANK = { sur: 0, probable: 1, meme_lieu: 2 };
pairs.sort((a, b) => RANK[a.match] - RANK[b.match] || b.sim - a.sim || (a.d ?? 1e9) - (b.d ?? 1e9));

const usedO = new Set(), usedF = new Set(), rows = [];
for (const p of pairs) {
  if (usedO.has(p.o) || usedF.has(p.f)) continue;
  usedO.add(p.o); usedF.add(p.f);
  rows.push({ match: p.match, distance_m: p.d ?? '', deja_verifiee: p.f.status === '' ? 'oui' : '', siret: p.f.siret, fiche_name: p.f.name, al_name: p.o.name, commune_name: p.f.commune_name, address: p.f.address, al_address: p.o.address, fiche_phone: p.f.phone, phone: p.o.phone, fiche_website: p.f.website, website: p.o.website, activity: p.o.activity, al_id: p.o.id });
}
const rest = al.filter((o) => !usedO.has(o));
writeFileSync(`${OUT}/candidats.csv`, stringifyCsv(['match', 'distance_m', 'deja_verifiee', 'siret', 'fiche_name', 'al_name', 'commune_name', 'address', 'al_address', 'fiche_phone', 'phone', 'fiche_website', 'website', 'activity', 'al_id'], rows));
writeFileSync(`${OUT}/sans_fiche.csv`, stringifyCsv(['name', 'commune', 'postal_code', 'address', 'phone', 'website', 'activity', 'id'], rest));

const count = (list, k) => list.filter((x) => x[k]).length;
const by = (m) => rows.filter((r) => r.match === m);
const gain = rows.filter((r) => r.match !== 'meme_lieu' && ((r.phone && !r.fiche_phone) || (r.website && !r.fiche_website)));
const report = `# Export ACCESLIBRE, Aude (${new Date().toISOString().slice(0, 10)})

Source : ACCESLIBRE / data.gouv.fr, Licence Ouverte 2.0 (mention de la source obligatoire). Rien n'a été publié.

Colonnes du fichier source : ${data.header.join(', ')}
Lignes lues : ${data.total} ; établissements de l'Aude retenus : ${al.length}

| Ensemble | Objets | Téléphone | Site |
|---|---|---|---|
| Tous | ${al.length} | ${count(al, 'phone')} | ${count(al, 'website')} |
| Rapprochement sûr | ${by('sur').length} | ${count(by('sur'), 'phone')} | ${count(by('sur'), 'website')} |
| Rapprochement probable | ${by('probable').length} | ${count(by('probable'), 'phone')} | ${count(by('probable'), 'website')} |
| Même lieu, autre nom | ${by('meme_lieu').length} | ${count(by('meme_lieu'), 'phone')} | ${count(by('meme_lieu'), 'website')} |
| Sans fiche | ${rest.length} | ${count(rest, 'phone')} | ${count(rest, 'website')} |

Fiches (sûr ou probable) gagnant un téléphone ou un site : ${gain.length}
`;
writeFileSync(`${OUT}/rapport.md`, report);
console.log(report);
