/**
 * Formulaires sans backend. « Envoyer » passe par l'API AJAX de FormSubmit : la personne reste sur la page.
 * « Envoyer par e-mail » ouvre sa messagerie avec le message déjà rédigé (aucun service tiers).
 * FormSubmit n'achemine rien tant que le destinataire n'a pas activé le formulaire (lien reçu au premier envoi).
 */
export function initForm(form: HTMLFormElement) {
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const endpoint = (form.dataset.endpoint ?? '').replace('formsubmit.co/', 'formsubmit.co/ajax/');
  const email = form.dataset.email ?? '';
  const subject = form.dataset.subject ?? 'Garage Aude';
  // Messages traduits, fournis par la page.
  const m = JSON.parse(form.dataset.msgs ?? '{}') as Record<string, string>;

  const show = (kind: 'ok' | 'error' | 'info', text: string) => {
    status.hidden = false;
    status.className =
      'rounded-lg p-4 text-base font-semibold ' + (kind === 'ok' ? 'bg-vine/15 text-ink' : kind === 'error' ? 'bg-brand/15 text-ink' : 'bg-sand text-ink');
    status.textContent = text; // texte brut : aucune injection possible
    status.focus();
  };

  // Champs obligatoires, avec un message clair sous chacun.
  const valid = () => {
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
    if (!invalid.length) return true;
    show('error', m.fixErrors);
    form.querySelector<HTMLElement>(`#${invalid[0]}`)?.focus();
    return false;
  };

  const values = (): Record<string, string> => {
    const data = new FormData(form);
    data.delete('website_hp');
    return Object.fromEntries([...data.entries()].map(([k, v]) => [k, String(v).trim()]).filter(([, v]) => v));
  };

  form.querySelector('[data-mail]')?.addEventListener('click', () => {
    if (!valid()) return;
    const body = Object.entries(values()).map(([k, v]) => `${k}: ${v}`).join('\n');
    location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    show('info', m.mailto);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Champ piège anti-spam : ignoré par les humains.
    if ((form.elements.namedItem('website_hp') as HTMLInputElement | null)?.value) return;
    if (!valid()) return;

    const data = values();
    const reply = Object.values(data).find((v) => /^\S+@\S+\.\S+$/.test(v));
    button.disabled = true;
    show('info', m.sending);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: subject, _template: 'table', ...(reply ? { _replyto: reply } : {}) }),
        signal: AbortSignal.timeout(20000),
      });
      const json = (await res.json()) as { success?: boolean | string };
      if (!res.ok || String(json.success) !== 'true') throw new Error('refus');
      show('ok', m.sent);
      form.reset();
    } catch {
      show('error', m.failed);
    } finally {
      button.disabled = false;
    }
  });
}
