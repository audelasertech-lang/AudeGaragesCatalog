/**
 * Configuration centrale du site. Rien ici n'est secret : tout est visible côté navigateur.
 * Les valeurs vides (courriel, URL…) doivent être fournies par le propriétaire du site.
 */
export const SITE = {
  name: 'Garage Aude',
  tagline: "L'annuaire des garages et services auto de l'Aude (11), en Occitanie, France",
  description:
    "Trouvez un garage ou un service automobile dans l'Aude : filtrez par commune, par service ou par nom, et contactez directement l'atelier.",
  locale: 'fr_FR',
  /** URL publique (canonical, hreflang, Open Graph). À changer via PUBLIC_SITE_URL le jour où un domaine propre est branché. */
  url: ((import.meta.env.PUBLIC_SITE_URL as string | undefined) || 'https://audegaragescatalog.audelasertech.workers.dev').replace(/\/$/, ''),
  /** Courriel de contact fourni par le propriétaire ; surchargeable via PUBLIC_CONTACT_EMAIL. */
  contactEmail: (import.meta.env.PUBLIC_CONTACT_EMAIL as string | undefined) || 'audelasertech@gmail.com',
  /** Éditeur du site (fourni par le propriétaire le 2026-11-28). Aucune société immatriculée à ce jour. */
  publisher: { name: 'Maxime Obodovskiy', brand: 'OMD STUDIO', status: "Personne physique — aucune société immatriculée à ce jour" },
  /**
   * Service de formulaire tiers gratuit (FormSubmit) : transmet les envois par courriel, photo jointe comprise (10 Mo max au total).
   * Au premier envoi, FormSubmit écrit au propriétaire pour activer le formulaire. Surchargeable via PUBLIC_FORM_ENDPOINT (chaîne vide = mailto).
   */
  formEndpoint: (import.meta.env.PUBLIC_FORM_ENDPOINT as string | undefined) ?? 'https://formsubmit.co/audelasertech@gmail.com',
  department: { name: 'Aude', code: '11', region: 'Occitanie' },
} as const;

/** Navigation principale : chemin neutre (sans langue) + clé de traduction. */
export const NAV = [
  { href: '/garages/', key: 'navigation.garages' },
  { href: '/communes/', key: 'navigation.communes' },
  { href: '/services/', key: 'navigation.services' },
  { href: '/publicite/', key: 'navigation.professionals' },
] as const;
