#!/usr/bin/env node
/**
 * Exporte les établissements actifs du département 11 classés NAF 45.20A / 45.20B
 * depuis l'API publique « Recherche d'entreprises » (données SIRENE, Licence Ouverte, sans clé).
 * Écrit data/garages_sirene.csv (même format que docs/CHATGPT_DATA_PROMPT.md, status = a_verifier) et data/sirene/raw-*.json.
 * Rien n'est inventé : téléphone, site, horaires, photo restent vides (à compléter après vérification).
 * Usage : node scripts/fetch-sirene.mjs        (SIRENE_BASE pour les tests)
 */
import { writeFileSync, mkdirSync } from 'node:fs';

const BASE = process.env.SIRENE_BASE ?? 'https://recherche-entreprises.api.gouv.fr/search';
const NAFS = ['45.20A', '45.20B'];
const today = new Date().toISOString().slice(0, 10);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url) {
  for (let attempt = 1; attempt <= 6; attempt++) {
    const res = await fetch(url, { headers: { accept: 'application/json', 'user-agent': 'garage-aude-data/1.0' } });
    if (res.ok) return res.json();
    if (res.status === 429 || res.status >= 500) { await sleep(1500 * attempt); continue; }
    throw new Error(`HTTP ${res.status} pour ${url}`);
  }
  throw new Error(`Trop d'échecs pour ${url}`);
}

const small = new Set(['de', 'du', 'des', 'la', 'le', 'les', 'et', 'en', 'sur', 'sous', 'd', 'l']);
const titleCase = (s = '') => s.toLowerCase().replace(/(^|[\s\-'’])([a-zà-öø-ÿ])/g, (m, p, c, off) => {
  const word = s.toLowerCase().slice(off + p.length).split(/[\s\-'’]/)[0];
  return off > 0 && small.has(word) ? m : p + c.toUpperCase();
});
const csv = (v) => { const s = String(v ?? ''); return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const HEADER = 'name,commune_name,postal_code,address,phone,website,services,opening_hours,description,source_type,source_url,last_verified_at,siret,naf_code,photo_url,photo_page_url,photo_license,photo_credit,photo_status,confidence,status,notes'.split(',');

mkdirSync('data/sirene', { recursive: true });
const found = new Map();

for (const naf of NAFS) {
  const raw = [];
  for (let page = 1; ; page++) {
    const url = `${BASE}?activite_principale=${naf}&departement=11&etat_administratif=A&per_page=25&page=${page}&limite_matching_etablissements=100`;
    const data = await getJson(url);
    const results = data.results ?? [];
    raw.push(...results);
    process.stderr.write(`NAF ${naf} page ${page}/${data.total_pages ?? '?'} (${results.length} entreprises)\n`);
    for (const r of results) {
      for (const e of r.matching_etablissements ?? []) {
        if (e.etat_administratif !== 'A' || !/^11\d{3}$/.test(e.code_postal ?? '') || e.activite_principale !== naf) continue;
        found.set(e.siret, { r, e, naf });
      }
    }
    if (!results.length || page >= (data.total_pages ?? 1)) break;
    await sleep(300); // limite : 7 requêtes/s
  }
  writeFileSync(`data/sirene/raw-${naf.replace('.', '')}.json`, JSON.stringify(raw, null, 1));
}

const rows = [];
for (const { r, e, naf } of found.values()) {
  const notes = [];
  const isSoleTrader = String(r.nature_juridique) === '1000';
  const brand = e.nom_commercial || (e.liste_enseignes ?? [])[0] || '';
  let name = brand || r.nom_complet || r.nom_raison_sociale || '';
  let status = 'a_verifier';
  if (isSoleTrader && !brand) { status = 'exclure'; notes.push('entrepreneur_individuel_sans_enseigne (nom de personne : non publié)'); }
  if (/PI[EÈ]CES|PARTS|VENTE|DISTRIBUTION|LOCATION|MOTO|CYCLE|IMPORT|EXPORT/i.test(name)) notes.push('nom_evoque_autre_activite');
  const cp = e.code_postal, city = e.libelle_commune ?? '';
  let street = (e.adresse ?? '').replace(new RegExp(`\\s*${cp}\\s+.*$`), '').trim();
  if (!/^\d/.test(street) && street) notes.push('adresse_sans_numero');
  if (!street) notes.push('adresse_absente');
  let services = '';
  if (naf === '45.20A') { services = 'entretien-revision'; notes.push('services_inferred_from_naf'); }
  else notes.push('NAF 45.20B (véhicules non légers) : services à déterminer');
  if (e.date_creation && e.date_creation >= `${new Date().getFullYear() - 1}-01-01`) notes.push(`etablissement_recent (${e.date_creation})`);
  notes.push('confirmer accueil du public et prestations sur le site officiel');
  const row = {
    name, commune_name: titleCase(city), postal_code: cp, address: titleCase(street), services, source_type: 'sirene',
    source_url: `https://annuaire-entreprises.data.gouv.fr/etablissement/${e.siret}`, last_verified_at: today,
    siret: e.siret, naf_code: naf, confidence: 'medium', status, notes: notes.join('; '),
  };
  rows.push(HEADER.map((h) => csv(row[h])).join(','));
}
rows.sort();
writeFileSync('data/garages_sirene.csv', [HEADER.join(','), ...rows].join('\n') + '\n');
const ex = rows.filter((x) => x.includes(',exclure,')).length;
console.log(`✔ ${rows.length} établissements → data/garages_sirene.csv (${ex} exclus automatiquement, ${rows.length - ex} à vérifier)`);
