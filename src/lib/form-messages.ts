/** Messages passés au script des formulaires. */
export const formMessages = (t: (k: string) => string) => ({
  errRequired: t('forms.errRequired'),
  errFormat: t('forms.errFormat'),
  fixErrors: t('forms.fixErrors'),
  sending: t('quick.sending'),
  sent: t('quick.sent'),
  failed: t('quick.failed'),
  mailto: t('quick.mailto'),
});
