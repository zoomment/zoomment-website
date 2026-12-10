import type { Metadata } from 'next';
import { openGraphBase } from '@/app/shared-metadata';
import { htmlLang, localePath, locales, ogLocale, type Locale } from './config';

/**
 * Title, description and hreflang links for a page that exists in every
 * language. `path` is the English path, like "/benefits".
 */
export const translatedPageMetadata = (
  locale: Locale,
  path: string,
  { title, description }: { title: string; description: string }
): Metadata => ({
  title,
  description,
  alternates: {
    canonical: localePath(locale, path),
    languages: {
      ...Object.fromEntries(
        locales.map((l) => [htmlLang[l], localePath(l, path)])
      ),
      'x-default': path,
    },
  },
  openGraph: {
    ...openGraphBase,
    locale: ogLocale[locale],
    alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    title,
    description,
    url: localePath(locale, path),
  },
});
