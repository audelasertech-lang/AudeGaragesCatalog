#!/usr/bin/env node
/**
 * Découpe les lignes « a_verifier » de data/garages_import.csv en lots à donner à ChatGPT
 * (voir docs/CHATGPT_VERIFICATION_PROMPT.md). Écrit data/batches/batch-NNN.csv (25 lignes, regroupées par commune).
 * Usage : node scripts/make-batches.mjs [taille=25]
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { parseCsv, toObjects, stringifyCsv } from './csv.mjs';

const size = Number(process.argv[2] ?? 25);
const { items } = toObjects(parseCsv(readFileSync('data/garages_import.csv', 'utf8')));
const todo = items.filter((r) => r.status === 'a_verifier' && !r.website && !r.phone);
const counts = new Map(); todo.forEach((r) => counts.set(r.commune_name, (counts.get(r.commune_name) ?? 0) + 1));
todo.sort((a, b) => counts.get(b.commune_name) - counts.get(a.commune_name) || a.commune_name.localeCompare(b.commune_name) || a.name.localeCompare(b.name));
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
