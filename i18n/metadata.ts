import type { Metadata } from 'next';
import { openGraphImage } from '@/app/shared-metadata';
import { htmlLang, localePath, locales, type Locale } from './config';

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
    ...openGraphImage,
    title,
    description,
    url: localePath(locale, path),
  },
});
