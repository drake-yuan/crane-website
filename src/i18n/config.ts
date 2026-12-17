export const locales = ['zh', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'zh';

export const localeMeta: Record<
  Locale,
  { htmlLang: string; ogLocale: string; path: string; label: string; shortLabel: string }
> = {
  zh: {
    htmlLang: 'zh-CN',
    ogLocale: 'zh_CN',
    path: '',
    label: '简体中文',
    shortLabel: '中文',
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    path: '/en',
    label: 'English',
    shortLabel: 'EN',
  },
};

export function isLocale(value: string | undefined): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

/** Root-relative URL for a locale. `path` may include a hash. */
export function localePath(locale: Locale, path = '/'): string {
  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  const base = path.slice(0, hashIndex >= 0 ? hashIndex : undefined);
  const clean = base.startsWith('/') ? base : `/${base}`;
  const prefix = localeMeta[locale].path;
  const resolved = `${prefix}${clean === '/' ? '' : clean}`;
  // Static hosts redirect `/en` to `/en/`; emit the slash form so canonical URLs
  // match what is actually served.
  return `${resolved === '' ? '/' : `${resolved}/`}${hash}`;
}

/** The other locale, used by the language switcher. */
export function otherLocale(locale: Locale): Locale {
  return locale === 'zh' ? 'en' : 'zh';
}
