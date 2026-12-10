import { MetadataRoute } from 'next';
import { getAllPosts } from '@/utils/blogApi';
import { htmlLang, localePath, locales } from '@/i18n/config';

const BASE_URL = 'https://zoomment.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = getAllPosts();

  // The blog index changes whenever the newest post is published.
  const latestPostDate = posts[0] ? new Date(posts[0].date) : undefined;

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Home, benefits and donate exist in every language. Each URL lists all of
  // its translations.
  const translated: [string, Partial<MetadataRoute.Sitemap[number]>][] = [
    ['/', { changeFrequency: 'yearly', priority: 1 }],
    ['/donate', { changeFrequency: 'monthly', priority: 0.8 }],
    ['/benefits', { changeFrequency: 'monthly', priority: 0.8 }],
  ];
  const translatedEntries: MetadataRoute.Sitemap = translated.flatMap(
    ([path, rest]) => {
      // https://zoomment.com rather than https://zoomment.com/, like before.
      const url = (l: (typeof locales)[number]) =>
        `${BASE_URL}${localePath(l, path)}`.replace(/\/$/, '');
      const languages = {
        ...Object.fromEntries(locales.map((l) => [htmlLang[l], url(l)])),
        'x-default': url('en'),
      };
      return locales.map((locale) => ({
        url: url(locale),
        alternates: { languages },
        ...rest,
      }));
    }
  );

  return [
    ...translatedEntries,
    {
      url: `${BASE_URL}/blog`,
      ...(latestPostDate ? { lastModified: latestPostDate } : {}),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...postEntries,
    {
      url: `${BASE_URL}/privacy-policy`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}

// Built once at build time (static export).
export const dynamic = 'force-static';
