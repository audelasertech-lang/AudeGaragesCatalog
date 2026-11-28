/**
 * Configuration centrale du site. Rien ici n'est secret : tout est visible côté navigateur.
 * Les valeurs vides (courriel, URL…) doivent être fournies par le propriétaire du site.
 */
export const SITE = {
  name: 'Garage Aude',
  tagline: "L'annuaire des garages et services auto de l'Aude (11)",
  description:
    "Trouvez un garage ou un service automobile dans l'Aude : filtrez par commune, par service ou par nom, et contactez directement l'atelier.",
  locale: 'fr_FR',
  /** URL publique, ex. https://garage-aude.pages.dev — vide tant que le site n'est pas publié. */
  url: (import.meta.env.PUBLIC_SITE_URL as string | undefined) ?? '',
  /** Courriel de contact fourni par le propriétaire ; surchargeable via PUBLIC_CONTACT_EMAIL. */
  contactEmail: (import.meta.env.PUBLIC_CONTACT_EMAIL as string | undefined) || 'audelasertech@gmail.com',
  /** Éditeur du site (fourni par le propriétaire le 2026-11-28). Aucune société immatriculée à ce jour. */
  publisher: { name: 'Maxime Obodovskiy', status: "Personne physique — aucune société immatriculée à ce jour" },
  /** Endpoint de formulaire optionnel (service tiers). */
  formEndpoint: (import.meta.env.PUBLIC_FORM_ENDPOINT as string | undefined) ?? '',
  department: { name: 'Aude', code: '11', region: 'Occitanie' },
} as const;

export const NAV = [
  { href: '/garages/', label: 'Garages' },
  { href: '/communes/', label: 'Communes' },
  { href: '/services/', label: 'Services' },
  { href: '/publicite/', label: 'Professionnels' },
] as const;
