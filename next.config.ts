import type { NextConfig } from 'next';
import { deployBasePath } from './src/config/deploy';

/**
 * The site is generated as a fully static bundle (`out/`) and served by a static
 * host (GitHub Pages or Netlify). No server runtime, no image optimizer, no
 * middleware: `/` is the Chinese page and `/en` is the English page, each with
 * its own root layout so the document `lang` attribute is correct in both.
 *
 * `basePath` comes from the selected deploy target (`src/config/deploy.ts`):
 * `/crane-website` for the GitHub Pages project site, `''` at the Netlify
 * domain root. Next.js then prefixes `_next/*` and the router links itself.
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
