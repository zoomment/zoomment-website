// The site's languages: the widget's, minus Western Armenian (hyw) for now.
// Its translation is kept in dictionaries/hyw.ts; to bring it back, add 'hyw'
// here and below, to i18n/index.ts, and to scriptFonts in app/fonts.ts.
// English lives at the root (/benefits); every other language gets a prefix
// (/ru/benefits).

export const locales = ['en', 'hy', 'ru', 'zh', 'es', 'ar'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

// Languages served under a prefix: everything except English.
export const prefixedLocales = locales.filter(
  (locale): locale is Exclude<Locale, 'en'> => locale !== defaultLocale
);

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

// Each language written in that language, for the switcher.
export const localeNames: Record<Locale, string> = {
  en: 'English',
  hy: 'Հայերեն',
  ru: 'Русский',
  zh: '中文',
  es: 'Español',
  ar: 'العربية',
};

// BCP 47 tags for <html lang> and hreflang.
export const htmlLang: Record<Locale, string> = {
  en: 'en',
  hy: 'hy',
  ru: 'ru',
  zh: 'zh-Hans',
  es: 'es',
  ar: 'ar',
};

// Open Graph wants language_TERRITORY.
export const ogLocale: Record<Locale, string> = {
  en: 'en_US',
  hy: 'hy_AM',
  ru: 'ru_RU',
  zh: 'zh_CN',
  es: 'es_ES',
  ar: 'ar_AR',
};

export const dir = (locale: Locale): 'ltr' | 'rtl' =>
  locale === 'ar' ? 'rtl' : 'ltr';

// Pages that exist in every language. The blog and the privacy policy are
// English only.
export const translatedPaths = ['/', '/benefits', '/donate'] as const;

/** The URL of `path` (an English path like "/benefits") in `locale`. */
export const localePath = (locale: Locale, path: string) => {
  if (locale === defaultLocale) return path;
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
};

/** Splits "/ru/benefits" into ["ru", "/benefits"] and "/blog" into ["en", "/blog"]. */
export const splitPath = (pathname: string): [Locale, string] => {
  const [, first, ...rest] = pathname.split('/');
  if (first && first !== defaultLocale && isLocale(first)) {
    return [first, `/${rest.join('/')}`.replace(/\/$/, '') || '/'];
  }
  return [defaultLocale, pathname || '/'];
};
