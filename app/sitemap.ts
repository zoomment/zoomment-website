import { MetadataRoute } from 'next';
import { getAllPosts } from '@/utils/blogApi';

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

  return [
    {
      url: BASE_URL,
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/blog`,
      ...(latestPostDate ? { lastModified: latestPostDate } : {}),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/donate`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/benefits`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...postEntries,
  ];
}

// Built once at build time (static export).
export const dynamic = 'force-static';
