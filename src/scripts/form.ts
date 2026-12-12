/**
 * Gestion des formulaires statiques (sans backend dans le MVP).
 * Ordre de priorité : endpoint tiers (FormSubmit, envoi natif multipart pour joindre une photo) → mailto → message « non connecté ».
 * Après un envoi réussi, FormSubmit redirige vers la même page avec ?envoye=1 (message de confirmation).
 */
const MAX_PHOTO = 4 * 1024 * 1024; // 4 Mo (FormSubmit : 10 Mo au total par envoi)
const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function initForm(form: HTMLFormElement) {
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const endpoint = form.dataset.endpoint ?? '';
  const email = form.dataset.email ?? '';
  const subject = form.dataset.subject ?? 'Garage Aude';
  // Messages traduits, fournis par la page (dictionnaire « forms »).
  const m = JSON.parse(form.dataset.msgs ?? '{}') as Record<string, string>;

  const show = (kind: 'ok' | 'error' | 'info', html: string) => {
    status.hidden = false;
    status.className =
      'rounded-lg p-4 text-sm ' + (kind === 'ok' ? 'bg-vine/15 text-ink' : kind === 'error' ? 'bg-brand/15 text-ink' : 'bg-sand text-ink');
    status.textContent = html; // texte brut : aucune injection possible
    status.focus();
  };

  if (new URLSearchParams(location.search).get('envoye') === '1') show('ok', m.sentOk);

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
        err.textContent = bad ? (el.validity.typeMismatch ? m.errFormat : m.errRequired) : '';
      }
      if (bad) invalid.push(el.id);
    });
    if (invalid.length) {
      show('error', m.fixErrors);
      form.querySelector<HTMLElement>(`#${invalid[0]}`)?.focus();
      return;
    }

    // Photo facultative : type, poids et confirmation des droits.
    const photo = form.querySelector<HTMLInputElement>('input[type="file"][name="photo"]');
    if (photo?.files?.length) {
      const f = photo.files[0];
      const rights = form.querySelector<HTMLInputElement>('#f-photo-rights');
      const err = form.querySelector<HTMLElement>('#f-photo-err');
      const msg = !PHOTO_TYPES.includes(f.type) ? m.errPhotoType : f.size > MAX_PHOTO ? m.errPhotoSize : !rights?.checked ? m.errPhotoRights : '';
      if (err) { err.hidden = !msg; err.textContent = msg; }
      if (msg) { show('error', msg); photo.focus(); return; }
    }

    if (endpoint) {
      // Envoi natif (multipart) : seul moyen d'envoyer la photo en pièce jointe sans backend.
      const add = (name: string, value: string) => { const i = document.createElement('input'); i.type = 'hidden'; i.name = name; i.value = value; form.append(i); };
      add('_subject', subject);
      add('_next', `${location.origin}${location.pathname}?envoye=1`);
      add('_template', 'table');
      const reply = (form.elements.namedItem('contact_email') as HTMLInputElement | null)?.value;
      if (reply) add('_replyto', reply);
      (form.elements.namedItem('website_hp') as HTMLInputElement | null)?.setAttribute('disabled', '');
      form.action = endpoint; form.method = 'post'; form.enctype = 'multipart/form-data';
      HTMLFormElement.prototype.submit.call(form);
      return;
    }

    const data = new FormData(form);
    data.delete('website_hp');
    data.delete('photo');
    const lines = [...data.entries()].map(([k, v]) => `${k}: ${v}`);

    try {
      if (email) {
        location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
        show('ok', m.mailto);
      } else {
        show('info', m.notConnected);
      }
    } catch {
      show('error', m.failed);
    }
  });
}
