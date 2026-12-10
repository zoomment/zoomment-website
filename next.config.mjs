// The site is fully static: `next build` writes plain HTML to `out/`.
// Security headers and redirects live in vercel.json, because Next.js ignores
// headers() and redirects() in a static export.

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // No image optimisation server in a static export. All images are SVGs anyway.
  images: { unoptimized: true },
  // There are two root layouts (English at the root, other languages under
  // /[lang]), so the 404 page is app/global-not-found.tsx.
  experimental: { globalNotFound: true },
};

export default nextConfig;
