const isDev = process.env.NODE_ENV !== 'production';

// Origin of the API the dashboard talks to (from NEXT_PUBLIC_API_URL).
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

// Signed-in areas must never be framed (clickjacking).
const noFrameHeaders = [
  { key: 'Content-Security-Policy', value: buildCsp({ frameAncestors: "'none'" }) },
  { key: 'X-Frame-Options', value: 'DENY' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      { source: '/:path*', headers: commonHeaders },
      // Later entries override earlier ones for the same header key.
      { source: '/dashboard', headers: noFrameHeaders },
      { source: '/dashboard/:path*', headers: noFrameHeaders },
      { source: '/auth', headers: noFrameHeaders },
      { source: '/auth/:path*', headers: noFrameHeaders },
    ];
  },
};

export default nextConfig;
