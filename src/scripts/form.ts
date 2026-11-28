/**
 * Gestion des formulaires statiques (sans backend dans le MVP).
 * Ordre de priorité : endpoint tiers (PUBLIC_FORM_ENDPOINT) → mailto (PUBLIC_CONTACT_EMAIL) → message « non connecté ».
 * Rien n'est envoyé tant qu'aucune de ces options n'est configurée.
 */
export function initForm(form: HTMLFormElement) {
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const endpoint = form.dataset.endpoint ?? '';
  const email = form.dataset.email ?? '';
  const subject = form.dataset.subject ?? 'Message depuis Garage Aude';

  const show = (kind: 'ok' | 'error' | 'info', html: string) => {
    status.hidden = false;
    status.className =
      'rounded-lg p-4 text-sm ' + (kind === 'ok' ? 'bg-vine/15 text-ink' : kind === 'error' ? 'bg-brand/15 text-ink' : 'bg-sand text-ink');
    status.innerHTML = html;
    status.focus();
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Champ piège anti-spam : ignoré par les humains.
    if ((form.elements.namedItem('website_hp') as HTMLInputElement | null)?.value) return;

    // Messages d'erreur clairs, champ par champ.
    const invalid: string[] = [];
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('[required]').forEach((el) => {
      const err = form.querySelector<HTMLElement>(`#${el.id}-err`);
      const bad = !el.checkValidity();
      el.setAttribute('aria-invalid', String(bad));
      if (err) {
        err.hidden = !bad;
        err.textContent = bad ? (el.validity.typeMismatch ? 'Format invalide.' : 'Ce champ est obligatoire.') : '';
      }
      if (bad) invalid.push(el.id);
    });
    if (invalid.length) {
      show('error', 'Merci de corriger les champs signalés avant d\'envoyer.');
      form.querySelector<HTMLElement>(`#${invalid[0]}`)?.focus();
      return;
    }

    const data = new FormData(form);
    data.delete('website_hp');
    const lines = [...data.entries()].map(([k, v]) => `${k}: ${v}`);

    try {
      if (endpoint) {
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        show('ok', '<strong>Merci, votre message a bien été transmis.</strong>');
      } else if (email) {
        location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
        show('ok', 'Votre application de messagerie s\'ouvre avec le message prérempli : <strong>vérifiez-le puis envoyez-le</strong>.');
      } else {
        show('info', '<strong>Formulaire non connecté (version de démonstration).</strong> Vos informations n\'ont pas été envoyées.');
      }
    } catch {
      show('error', 'L\'envoi a échoué. Réessayez dans un instant.');
    }
  });
}
