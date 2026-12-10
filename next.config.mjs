const isDev = process.env.NODE_ENV !== 'production';

// Origin of the API (from NEXT_PUBLIC_API_URL), allowed for the live widget in development.
const apiOrigin = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_API_URL ?? '').origin;
  } catch {
    return '';
  }
})();

// The embedded comments widget loads from the CDN and calls the hosted API.
const WIDGET_SCRIPT_ORIGIN = 'https://cdn.zoomment.com';
const WIDGET_API_ORIGIN = 'https://api.zoomment.com';

const buildCsp = ({ frameAncestors }) =>
  [
    "default-src 'self'",
    // Next.js and antd inject inline scripts/styles; no nonce pipeline yet.
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} ${WIDGET_SCRIPT_ORIGIN}`,
    "style-src 'self' 'unsafe-inline'",
    // Gravatar avatars, badges and post images.
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    `connect-src 'self' ${WIDGET_API_ORIGIN}${apiOrigin ? ` ${apiOrigin}` : ''}${isDev ? ' ws: wss:' : ''}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    `frame-ancestors ${frameAncestors}`,
  ].join('; ');

const commonHeaders = [
  { key: 'Content-Security-Policy', value: buildCsp({ frameAncestors: "'self'" }) },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [{ source: '/:path*', headers: commonHeaders }];
  },
  // The account area is gone: owners manage their site from the widget itself.
  // Old bookmarks and emailed sign-in links land on the homepage.
  async redirects() {
    return [
      { source: '/dashboard/:path*', destination: '/', permanent: false },
      { source: '/dashboard', destination: '/', permanent: false },
      { source: '/auth/:path*', destination: '/', permanent: false },
      { source: '/auth', destination: '/', permanent: false },
    ];
  },
};

export default nextConfig;
