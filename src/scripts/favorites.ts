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
    const label = (on ? b.dataset.textOn : b.dataset.textOff) ?? '';
    // N'écrire que si le texte change : sinon le MutationObserver ci-dessous boucle sans fin.
    if (txt && txt.textContent !== label) txt.textContent = label;
  });
}

/** Compteur de la carte « Favoris » de l'accueil et liste de la page /favoris/. */
function paintPanel() {
  const ids = new Set(read());
  const count = document.querySelector('[data-hero-panels] [data-fav-count]');
  if (count) count.textContent = `(${[...ids].filter((id) => index[id]).length})`;
  const page = document.querySelector('[data-fav-page]');
  if (!page) return;
  let shown = 0;
  page.querySelectorAll<HTMLElement>('li[data-garage]').forEach((li) => {
    const on = ids.has(li.dataset.id ?? '');
    li.toggleAttribute('data-is-fav', on);
    if (on) shown++;
  });
  page.querySelector<HTMLElement>('[data-fav-page-empty]')!.hidden = shown > 0;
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
});
paintButtons(); paintPanel();
// Les cartes « Récemment consultés » sont clonées après coup : on repeint.
new MutationObserver(paintButtons).observe(document.body, { childList: true, subtree: true });
