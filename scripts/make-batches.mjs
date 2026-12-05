#!/usr/bin/env node
/**
 * Découpe les lignes « a_verifier » de data/garages_import.csv en lots de vérification
 * (voir docs/CHATGPT_VERIFICATION_PROMPT.md). Écrit data/batches/batch-NNN.csv (10 lignes par défaut).
 * Les noms qui ressemblent à une entreprise (garage, auto, carrosserie…) passent en premier ;
 * les noms de personnes et les catégories douteuses (vitrage, poids lourds…) en dernier.
 * Usage : node scripts/make-batches.mjs [taille=10]
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { parseCsv, toObjects, stringifyCsv } from './csv.mjs';

const size = Number(process.argv[2] ?? 10);
const { items } = toObjects(parseCsv(readFileSync('data/garages_import.csv', 'utf8')));
const todo = items.filter((r) => r.status === 'a_verifier' && !r.website && !r.phone);
const BIZ = /GARAGE|AUTO|CARROSS|MECA|MOTOR|\bCAR\b|PNEU|SERVICE|SARL|SAS|EURL|STATION|CENTRE|ATELIER|DIAG|MOTO/i;
const score = (r) => (BIZ.test(r.name) ? 0 : 2) + (r.notes.includes('categorie_probable') ? 1 : 0);
todo.sort((a, b) => score(a) - score(b) || a.commune_name.localeCompare(b.commune_name) || a.name.localeCompare(b.name));
rmSync('data/batches', { recursive: true, force: true }); mkdirSync('data/batches', { recursive: true });
const H = ['siret', 'name', 'commune_name', 'postal_code', 'address', 'naf_code'];
let n = 0; const index = [];
for (let i = 0; i < todo.length; i += size) {
  const part = todo.slice(i, i + size); n++;
  const f = `batch-${String(n).padStart(3, '0')}.csv`;
  writeFileSync(`data/batches/${f}`, stringifyCsv(H, part));
  index.push(`${f}: ${part.length} lignes — ${[...new Set(part.map((r) => r.commune_name))].join(', ')}`);
}
writeFileSync('data/batches/INDEX.txt', index.join('\n') + '\n');
console.log(`✔ ${todo.length} lignes en ${n} lots → data/batches/ (voir INDEX.txt)`);
