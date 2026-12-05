/** Mini lecteur/écrivain CSV (RFC 4180) sans dépendance. */
export function parseCsv(text) {
  const rows = []; let row = [], cell = '', q = false;
  text = text.replace(/^﻿/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim() !== ''));
}
export const toObjects = (rows) => { const [h, ...l] = rows; return { header: h.map((x) => x.trim()), items: l.map((r) => Object.fromEntries(h.map((k, i) => [k.trim(), (r[i] ?? '').trim()]))) }; };
const esc = (v) => { const s = String(v ?? ''); return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
export const stringifyCsv = (header, items) => [header.join(','), ...items.map((o) => header.map((h) => esc(o[h])).join(','))].join('\n') + '\n';
