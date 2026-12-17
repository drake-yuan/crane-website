import type { NextConfig } from 'next';

/**
 * The site is generated as a fully static bundle (`out/`) and served by a static
 * host (Cloudflare Pages). No server runtime, no image optimizer, no middleware:
 * `/` is the Chinese page and `/en` is the English page, each with its own root
 * layout so the document `lang` attribute is correct in both.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Security headers live in `public/_headers` because static hosts do not run
  // the Next.js header pipeline. See that file for the CSP.
};

export default nextConfig;
