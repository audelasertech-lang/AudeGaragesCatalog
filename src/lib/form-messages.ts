/** Messages passés au script des formulaires. */
export const formMessages = (t: (k: string) => string) => ({
  errRequired: t('forms.errRequired'),
  errFormat: t('forms.errFormat'),
  fixErrors: t('forms.fixErrors'),
  mailto: t('quick.mailto'),
});
