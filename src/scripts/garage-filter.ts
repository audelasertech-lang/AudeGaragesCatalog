/** Filtrage instantané de /garages/ : un seul moteur de recherche, partagé avec le formulaire de l'accueil (paramètres d'URL). */
const form = document.querySelector<HTMLFormElement>('[data-garage-filter-form]');

if (form) {
  const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement;
  const where = field('where');
  const q = field('q');
  const service = form.elements.namedItem('service') as HTMLSelectElement;
  const verified = field('verified');
  const cards = Array.from(document.querySelectorAll<HTMLElement>('#results [data-garage]'));
  const count = document.getElementById('result-count')!;
  const empty = document.getElementById('empty')!;
  const resetWrap = document.getElementById('reset-wrap')!;
  const cfg = JSON.parse(document.getElementById('filter-i18n')!.textContent!) as {
    tag: string;
    countAll: Record<string, string>;
    countMatch: Record<string, string>;
  };
  const rules = new Intl.PluralRules(cfg.tag);
  const nf = new Intl.NumberFormat(cfg.tag);
  const say = (forms: Record<string, string>, n: number) => (forms[rules.select(n)] ?? forms.other).replace('{n}', nf.format(n));

  function apply(updateUrl: boolean) {
    const place = norm(where.value);
    const name = norm(q.value);
    let n = 0;
    for (const el of cards) {
      const ok =
        (!place || (el.dataset.place ?? '').includes(place)) &&
        (!name || (el.dataset.name ?? '').includes(name) || (el.dataset.place ?? '').includes(name)) &&
        (!verified.checked || el.dataset.verified !== undefined) &&
        (!service.value || (el.dataset.services ?? '').split(' ').includes(service.value));
      el.hidden = !ok;
      if (ok) n++;
    }
    const active = Boolean(place || name || service.value || verified.checked);
    count.textContent = say(active ? cfg.countMatch : cfg.countAll, n);
    empty.hidden = n > 0;
    resetWrap.hidden = !active;
    document.dispatchEvent(new CustomEvent('garages:filtered'));
    if (updateUrl) {
      const p = new URLSearchParams();
      if (where.value.trim()) p.set('where', where.value.trim());
      if (q.value.trim()) p.set('q', q.value.trim());
      if (service.value) p.set('service', service.value);
      if (verified.checked) p.set('verified', '1');
      const qs = p.toString();
      history.replaceState(null, '', qs ? `?${qs}` : location.pathname);
    }
  }

  const params = new URLSearchParams(location.search);
  // Anciens liens (?commune=carcassonne) : on les traduit en nom de commune.
  const communeNames = JSON.parse(form.dataset.communes ?? '{}') as Record<string, string>;
  where.value = params.get('where') ?? communeNames[params.get('commune') ?? ''] ?? '';
  q.value = params.get('q') ?? '';
  const wantedService = params.get('service');
  if (wantedService && [...service.options].some((o) => o.value === wantedService)) service.value = wantedService;
  verified.checked = params.get('verified') === '1';
  apply(false);

  form.addEventListener('input', () => apply(true));
  form.addEventListener('submit', (e) => e.preventDefault());
  document.getElementById('reset')!.addEventListener('click', () => {
    form.reset();
    apply(true);
    where.focus();
  });
}

export {};
