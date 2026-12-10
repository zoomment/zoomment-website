import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://zoomment.com/sitemap.xml',
  };
}

// Built once at build time (static export).
export const dynamic = 'force-static';
