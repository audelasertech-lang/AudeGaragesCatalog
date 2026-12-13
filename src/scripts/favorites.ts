/**
 * Favoris : uniquement les identifiants des fiches choisies, stockés dans le navigateur (localStorage « ga:fav »).
 * Rien n'est envoyé nulle part.
 */
const KEY = 'ga:fav';
const read = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch { return []; }
};
const write = (ids: string[]) => { try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* indisponible */ } };

type Entry = { n: string; c: string; h: string };
const indexEl = document.getElementById('fav-index');
const index: Record<string, Entry> = indexEl ? JSON.parse(indexEl.textContent ?? '{}') : {};

function paintButtons() {
  const ids = new Set(read());
  document.querySelectorAll<HTMLButtonElement>('[data-fav]').forEach((b) => {
    const on = ids.has(b.dataset.fav ?? '');
    b.setAttribute('aria-pressed', String(on));
    const name = b.dataset.name ?? '';
    b.setAttribute('aria-label', (on ? b.dataset.labelOn : b.dataset.labelOff)?.replace('{name}', name) ?? '');
    const txt = b.querySelector('[data-fav-text]');
    if (txt) txt.textContent = (on ? b.dataset.textOn : b.dataset.textOff) ?? '';
  });
}

function paintPanel() {
  const panel = document.querySelector('[data-hero-panels]');
  if (!panel) return;
  const ids = read().filter((id) => index[id]);
  const list = panel.querySelector('[data-fav-list]')!;
  list.replaceChildren();
  for (const id of ids) {
    const e = index[id];
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = e.h;
    a.className = 'block rounded-lg px-2.5 py-2 hover:bg-sand';
    const s1 = document.createElement('span'); s1.className = 'block text-sm font-bold leading-tight'; s1.textContent = e.n;
    const s2 = document.createElement('span'); s2.className = 'block text-xs text-ink-soft'; s2.textContent = e.c;
    a.append(s1, s2); li.append(a); list.append(li);
  }
  panel.querySelector<HTMLElement>('[data-fav-empty]')!.hidden = ids.length > 0;
  panel.querySelector('[data-fav-count]')!.textContent = `(${ids.length})`;
}

document.addEventListener('click', (ev) => {
  const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-fav]');
  if (btn) {
    ev.preventDefault();
    const id = btn.dataset.fav ?? '';
    const ids = read();
    write(ids.includes(id) ? ids.filter((x) => x !== id) : [id, ...ids].slice(0, 50));
    paintButtons(); paintPanel();
    return;
  }
  const tab = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-hero-panels] [role=tab]');
  if (tab) {
    const root = tab.closest('[data-hero-panels]')!;
    root.querySelectorAll<HTMLElement>('[role=tab]').forEach((x) => x.setAttribute('aria-selected', String(x === tab)));
    root.querySelectorAll<HTMLElement>('[role=tabpanel]').forEach((p) => (p.hidden = p.id !== tab.getAttribute('aria-controls')));
  }
});
paintButtons(); paintPanel();
// Les cartes « Récemment consultés » sont clonées après coup : on repeint.
new MutationObserver(paintButtons).observe(document.body, { childList: true, subtree: true });
