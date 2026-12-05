#!/usr/bin/env node
/**
 * Pré-tri par le NOM (heuristique, réversible) sur data/garages_import.csv :
 *  - nom évoquant lavage / nettoyage / esthétique auto : status = exclure (pas un garage de réparation) ;
 *  - nom évoquant pare-brise, poids lourds, moto, dépannage, pièces… : reste « a_verifier » avec une note.
 * Pour réintégrer une ligne exclue : vider sa colonne status après vérification.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { parseCsv, toObjects, stringifyCsv } from './csv.mjs';

const WASH = /\b(LAVAGE|LAVE|WASH|CLEAN\w*|NETTOYAGE|NETTOY\w*|DETAILING|DETAILLING|ESTHETIC\w*|SHINE\w*|BRILLANCE|PRESSING|HYGIENOS|CALAMINE|AUTONET|LAV'?AUTO|LAV'?OTO|EASYWASH|ECOLUSTR|GFCLEAN)\b/i;
const OTHER = [[/PARE.?BRISE|GLASS|VITRAGE/i, 'vitrage'], [/POIDS.?LOURDS|TRUCK|\bPL\b|\bVI\b|V\.I|TACHYGRAPHE/i, 'poids lourds'], [/MOTO|BIKE|CYCLO/i, 'moto'], [/DEPANNAGE|DÉPANNAGE|LEVAGE/i, 'dépannage'], [/PI[EÈ]CES|PARTS\b|MOTOCULTURE|AGRI/i, 'pièces/agricole'], [/LOCATION|LOC'|TAXI|CAB\b/i, 'location'], [/RECYCLAGE|RECUP/i, 'recyclage']];

const m = toObjects(parseCsv(readFileSync('data/garages_import.csv', 'utf8')));
let excl = 0, flagged = 0;
for (const r of m.items) {
  if (r.status !== 'a_verifier') continue;
  if (WASH.test(r.name)) { r.status = 'exclure'; r.notes = `exclu_auto: nom évoquant lavage/nettoyage; ${r.notes}`; excl++; continue; }
  const hit = OTHER.find(([re]) => re.test(r.name));
  if (hit && !r.notes.includes('categorie_probable')) { r.notes = `categorie_probable: ${hit[1]}; ${r.notes}`; flagged++; }
}
writeFileSync('data/garages_import.csv', stringifyCsv(m.header, m.items));
const c = {}; m.items.forEach((r) => (c[r.status || 'publiable'] = (c[r.status || 'publiable'] ?? 0) + 1));
console.log(`✔ ${excl} lignes exclues (lavage/nettoyage), ${flagged} signalées. État : ${JSON.stringify(c)}`);
