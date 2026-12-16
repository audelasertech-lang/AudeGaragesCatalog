#!/usr/bin/env node
/**
 * Fusionne un lot vérifié (CSV renvoyé par ChatGPT) dans data/garages_import.csv, clé = siret.
 * Règles de sécurité :
 *  - seules les colonnes de vérification sont reprises (phone, website, services, opening_hours, description, source_*, photo_*, confidence, status, notes) ;
 *  - une cellule vide n'efface jamais une valeur existante ;
 *  - une ligne n'est « publiable » (status vide) que si une source officielle du garage est citée ET qu'un téléphone ou un site est présent ; sinon elle reste « a_verifier ».
 * Usage : node scripts/merge-batch.mjs data/batches/verifie-001.csv
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { parseCsv, toObjects, stringifyCsv } from './csv.mjs';

const file = process.argv[2];
if (!file) { console.error('Usage : node scripts/merge-batch.mjs <lot.csv>'); process.exit(1); }
const master = toObjects(parseCsv(readFileSync('data/garages_import.csv', 'utf8')));
const batch = toObjects(parseCsv(readFileSync(file, 'utf8')));
const bySiret = new Map(master.items.map((r) => [r.siret, r]));
const FIELDS = ['phone', 'website', 'services', 'opening_hours', 'description', 'source_type', 'source_url', 'last_verified_at', 'photo_url', 'photo_page_url', 'photo_license', 'photo_credit', 'photo_status', 'confidence', 'status', 'notes'];
const stats = { maj: 0, publiables: 0, aVerifier: 0, exclus: 0, inconnus: [], downgraded: [] };

for (const b of batch.items) {
  const m = bySiret.get(b.siret.replace(/\s/g, ''));
  if (!m) { stats.inconnus.push(b.siret || b.name); continue; }
  const before = JSON.stringify(m);
  for (const f of FIELDS) if (b[f] !== undefined && b[f] !== '') m[f] = b[f];
  m.phone = (m.phone || '').replace(/[\s.\-]/g, '').replace(/^\+33/, '0');
  if (b.status === '' || b.status === undefined) {
    // le lot revendique « publiable » : contrôle
    const officialSource = ['site_officiel', 'page_reseau', 'declaration_garage'].includes(m.source_type);
    if (!(officialSource && (m.phone || m.website) && m.services)) { m.status = 'a_verifier'; m.notes = `${m.notes}; fusion: non publiable (source officielle du garage + téléphone ou site + services requis)`; stats.downgraded.push(m.name); }
    else m.status = '';
  }
  if (JSON.stringify(m) !== before) stats.maj++;
  if (m.status === '') stats.publiables++; else if (m.status === 'exclure') stats.exclus++; else stats.aVerifier++;
}
writeFileSync('data/garages_import.csv', stringifyCsv(master.header, master.items));
console.log(`✔ ${stats.maj} lignes mises à jour — publiables : ${stats.publiables}, à vérifier : ${stats.aVerifier}, exclues : ${stats.exclus}`);
if (stats.downgraded.length) console.log(`⚠ rétrogradées en a_verifier : ${stats.downgraded.join(', ')}`);
if (stats.inconnus.length) console.log(`✘ SIRET inconnus (ignorés) : ${stats.inconnus.join(', ')}`);
