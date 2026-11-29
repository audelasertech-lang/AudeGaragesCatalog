import { DEFAULT_LOCALE, LOCALE_META, type Locale } from './config';
import fr from './locales/fr';
import en from './locales/en';
import es from './locales/es';
import ca from './locales/ca';
import de from './locales/de';
import ru from './locales/ru';
import it from './locales/it';
import ar from './locales/ar';

export type Plural = Partial<Record<'zero' | 'one' | 'two' | 'few' | 'many', string>> & { other: string };
export type Entry = string | string[] | Plural | { [k: string]: Entry };
export type Dict = { [namespace: string]: { [key: string]: Entry } };

const dicts: Record<Locale, Dict> = { fr, en, es, ca, de, ru, it, ar } as Record<Locale, Dict>;

function walk(dict: Dict, key: string): Entry | undefined {
  let cur: unknown = dict;
  for (const part of key.split('.')) {
    if (cur === null || typeof cur !== 'object') return undefined;
    cur = (cur as Record<string, unknown>)[part];
  }
  return cur as Entry | undefined;
}

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fill = (s: string, vars?: Record<string, string | number>) =>
  vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;

export function createT(locale: Locale) {
  const tag = LOCALE_META[locale].tag;
  const rules = new Intl.PluralRules(tag);
  const nf = new Intl.NumberFormat(tag);

  /** Valeur dans la langue courante ; à défaut, en français ; à défaut (faute de frappe) → le build échoue. */
  const raw = (key: string): Entry => {
    const v = walk(dicts[locale], key) ?? walk(fr as Dict, key);
    if (v === undefined) throw new Error(`i18n : clé inconnue « ${key} »`);
    return v;
  };

  const t = (key: string, vars?: Record<string, string | number>): string => fill(String(raw(key)), vars);
  t.list = (key: string): string[] => raw(key) as string[];
  t.raw = raw;
  t.has = (key: string): boolean => walk(dicts[locale], key) !== undefined;
  /** Valeur présente uniquement dans la langue courante (sans repli) — pour le contenu éditorial optionnel. */
  t.own = (key: string): Entry | undefined => walk(dicts[locale], key);
  t.plural = (key: string, n: number, vars?: Record<string, string | number>): string => {
    const forms = raw(key) as Plural;
    return fill(forms[rules.select(n)] ?? forms.other, { n: nf.format(n), ...vars });
  };
  /** Texte avec **gras** et [[lien]] (les liens sont pris dans l'ordre de `hrefs`). Renvoie du HTML. */
  const render = (s: string, hrefs: string[] = []): string => {
    let i = 0;
    return escapeHtml(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\[\[(.+?)\]\]/g, (_m, text) => `<a href="${hrefs[i++] ?? '#'}">${text}</a>`);
  };
  t.rich = (key: string, vars?: Record<string, string | number>, hrefs: string[] = []): string => render(fill(String(raw(key)), vars), hrefs);
  /** Même rendu pour une chaîne déjà extraite d'une liste. */
  t.rich_str = (s: string): string => render(s);
  t.date = (iso: string) =>
    new Date(`${iso}T00:00:00Z`).toLocaleDateString(tag, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  t.number = (n: number) => nf.format(n);
  return t;
}
export type T = ReturnType<typeof createT>;

/** Dictionnaire d'une langue (pour exposer au JavaScript client un sous-ensemble de chaînes). */
export const dictOf = (locale: Locale): Dict => dicts[locale] ?? dicts[DEFAULT_LOCALE];
