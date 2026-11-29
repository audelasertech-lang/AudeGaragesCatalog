/**
 * « Récemment consultés » : on ne mémorise que les identifiants des fiches vues (6 maximum, les plus récentes d'abord),
 * uniquement dans le navigateur de la personne (localStorage). Rien n'est envoyé nulle part.
 */
const KEY = 'ga:recent';
const MAX = 6;

function read(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}
function write(ids: string[]) {
  try { localStorage.setItem(KEY, JSON.stringify(ids.slice(0, MAX))); } catch { /* stockage indisponible */ }
}

// 1) Fiche garage : enregistrer la visite (sans doublon, la plus récente en tête).
const viewed = document.querySelector<HTMLElement>('[data-record-view]')?.dataset.recordView;
if (viewed) write([viewed, ...read().filter((id) => id !== viewed)]);

// 2) Accueil : afficher le bloc s'il y a un historique valide.
const section = document.getElementById('recent');
const tpl = document.getElementById('all-cards') as HTMLTemplateElement | null;
if (section && tpl) {
  const list = section.querySelector('ul')!;
  const byId = new Map<string, HTMLElement>();
  tpl.content.querySelectorAll<HTMLElement>('li[data-garage]').forEach((li) => byId.set(li.dataset.id ?? '', li));

  const render = () => {
    const ids = read().filter((id) => byId.has(id)); // ignore les fiches qui n'existent plus
    write(ids);
    list.replaceChildren();
    for (const id of ids) {
      const li = byId.get(id)!.cloneNode(true) as HTMLElement;
      // Évite les identifiants HTML en double avec le bloc « Dans l'annuaire ».
      li.querySelectorAll<HTMLElement>('[id]').forEach((el) => (el.id = `r-${el.id}`));
      li.querySelectorAll<HTMLElement>('[aria-labelledby]').forEach((el) => el.setAttribute('aria-labelledby', `r-${el.getAttribute('aria-labelledby')}`));
      list.append(li);
    }
    section.hidden = ids.length === 0;
  };
  render();
  section.querySelector('[data-recent-clear]')?.addEventListener('click', () => {
    write([]);
    render();
  });
}

export {};
