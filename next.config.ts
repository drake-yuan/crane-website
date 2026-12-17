import type { NextConfig } from 'next';
import { deployBasePath } from './src/config/deploy';

/**
 * The site is generated as a fully static bundle (`out/`) and served by a static
 * host (GitHub Pages). No server runtime, no image optimizer, no middleware:
 * `/` is the Chinese page and `/en` is the English page, each with its own root
 * layout so the document `lang` attribute is correct in both.
 *
 * `basePath` is what makes a GitHub Pages *project* site work: Next.js has to emit
 * `_next/*` and public-asset URLs prefixed with the repository name.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: 'export',
  trailingSlash: true,
  basePath: deployBasePath,
  assetPrefix: deployBasePath || undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
