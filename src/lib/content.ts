import type { T } from '../i18n';
import { communeBySlug } from '../data/communes';
import { serviceBySlug } from '../data/services';
import type { Commune, Service } from '../types/garage';

/** Contenu éditorial localisé : la langue courante surcharge les données françaises, champ par champ. */
export function serviceView(t: T, slug: string): Service {
  const base = serviceBySlug(slug)!;
  const k = `content.services.${slug}`;
  return {
    ...base,
    name: (t.own(`${k}.name`) as string) ?? base.name,
    short: (t.own(`${k}.short`) as string) ?? base.short,
    intro: (t.own(`${k}.intro`) as string) ?? base.intro,
    tips: (t.own(`${k}.tips`) as string[]) ?? base.tips,
    questions: (t.own(`${k}.questions`) as string[]) ?? base.questions,
  };
}

export function communeView(t: T, slug: string): Commune {
  const base = communeBySlug(slug)!;
  const k = `content.communes.${slug}`;
  return {
    ...base,
    name: (t.own(`${k}.name`) as string) ?? base.name,
    tagline: (t.own(`${k}.tagline`) as string) ?? base.tagline,
    intro: (t.own(`${k}.intro`) as string) ?? base.intro,
  };
}

export const serviceLabel = (t: T, slug: string) => serviceView(t, slug).name;
export const communeLabel = (t: T, slug: string) => communeView(t, slug).name;

/** 0465710001 → 04 65 71 00 01 (format national français, utilisé partout). */
export const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
