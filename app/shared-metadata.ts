import type { Metadata } from 'next';

export const openGraphImage = {
  images: ['https://zoomment.com/og-image.png'],
};

// A page's openGraph replaces the layout's whole object rather than merging
// into it, so every page spreads these in.
export const openGraphBase = {
  ...openGraphImage,
  siteName: 'Zoomment',
  type: 'website',
  locale: 'en_US',
} satisfies Metadata['openGraph'];
