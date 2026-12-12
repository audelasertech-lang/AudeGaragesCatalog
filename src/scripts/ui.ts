/** Interactions globales : thème, menu mobile, sélecteur de langue. Aucune dépendance. */
const root = document.documentElement;

function store(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* stockage indisponible : le choix ne sera pas mémorisé */ }
}
function read(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

// ---- Thème : système par défaut, puis choix manuel mémorisé ----
const themeButtons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
const syncTheme = () => themeButtons.forEach((b) => b.setAttribute('aria-pressed', String(root.classList.contains('dark'))));
syncTheme();
themeButtons.forEach((b) =>
  b.addEventListener('click', () => {
    const dark = !root.classList.contains('dark');
    root.classList.toggle('dark', dark);
    store('ga:theme', dark ? 'dark' : 'light');
    syncTheme();
  }),
);
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!read('ga:theme')) { root.classList.toggle('dark', e.matches); syncTheme(); }
});

// ---- Menu mobile ----
const header = document.querySelector<HTMLElement>('[data-header]');
const navToggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const setMenu = (open: boolean) => {
  if (!header || !navToggle) return;
  header.toggleAttribute('data-menu-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
};
navToggle?.addEventListener('click', () => setMenu(!header?.hasAttribute('data-menu-open')));

// Accueil (bureau) : l'en-tête transparent prend un fond plein dès que la page défile.
if (header?.hasAttribute('data-overlay')) {
  const solid = () => header.classList.toggle('is-solid', window.scrollY > 8);
  solid();
  window.addEventListener('scroll', solid, { passive: true });
}

// ---- Langue : mémorisation du choix, conservation des filtres (?q=…) et de l'ancre ----
const langBox = document.querySelector<HTMLDetailsElement>('[data-lang-switcher]');
const langLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-lang]'));
const carryState = () => langLinks.forEach((a) => { a.search = location.search; a.hash = location.hash; });
carryState();
langBox?.addEventListener('toggle', carryState);
langLinks.forEach((a) => a.addEventListener('click', () => { carryState(); store('ga:lang', a.dataset.lang ?? 'fr'); }));

// ---- Échap et clic extérieur ----
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (langBox?.open) { langBox.open = false; langBox.querySelector('summary')?.focus(); }
  if (header?.hasAttribute('data-menu-open')) { setMenu(false); navToggle?.focus(); }
});
document.addEventListener('click', (e) => {
  if (langBox?.open && !langBox.contains(e.target as Node)) langBox.open = false;
});

export {};
