/**
 * Formulaires sans backend : « Envoyer par e-mail » ouvre la messagerie de la personne avec le message déjà rédigé.
 * Aucun service tiers, aucune réponse automatique ; c'est la personne qui envoie son message.
 */
export function initForm(form: HTMLFormElement) {
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const email = form.dataset.email ?? '';
  const subject = form.dataset.subject ?? 'Garage Aude';
  // Messages traduits, fournis par la page.
  const m = JSON.parse(form.dataset.msgs ?? '{}') as Record<string, string>;

  const show = (kind: 'error' | 'info', text: string) => {
    status.hidden = false;
    status.className = 'rounded-lg p-4 text-base font-semibold text-ink ' + (kind === 'error' ? 'bg-brand/15' : 'bg-sand');
    status.textContent = text; // texte brut : aucune injection possible
    status.focus();
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Champ piège anti-spam : ignoré par les humains.
    if ((form.elements.namedItem('website_hp') as HTMLInputElement | null)?.value) return;

    // Champs obligatoires, avec un message clair sous chacun.
    const invalid: string[] = [];
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('[required]').forEach((el) => {
      const err = form.querySelector<HTMLElement>(`#${el.id}-err`);
      const bad = !el.checkValidity() || (el.type !== 'checkbox' && !el.value.trim());
      el.setAttribute('aria-invalid', String(bad));
      if (err) {
        err.hidden = !bad;
        err.textContent = bad ? (el.validity.typeMismatch ? m.errFormat : m.errRequired) : '';
      }
      if (bad) invalid.push(el.id);
    });
    if (invalid.length) {
      show('error', m.fixErrors);
      form.querySelector<HTMLElement>(`#${invalid[0]}`)?.focus();
      return;
    }

    const data = new FormData(form);
    data.delete('website_hp');
    const body = [...data.entries()]
      .map(([k, v]) => [k, String(v).trim()])
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');
    location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    show('info', m.mailto);
  });
}
