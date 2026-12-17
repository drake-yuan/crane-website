import { deployBasePath, deployOrigin } from './deploy';

/**
 * Single place for anything that depends on the deployment environment.
 *
 * `null` means "not confirmed yet" — the UI renders a "coming soon" label
 * instead of a dead link. Never invent a URL here.
 */

/** Prefix a root-relative asset path with the deployment sub-path. */
function withBasePath(path: string): string {
  if (!deployBasePath) return path;
  return path.startsWith('/') ? `${deployBasePath}${path}` : `${deployBasePath}/${path}`;
}

export const siteConfig = {
  name: 'Crane',
  productName: 'Crane Desktop',
  /**
   * Absolute origin (including the sub-path) used for canonical URLs, Open Graph,
   * sitemap and llms.txt. Baked in at build time by the static export.
   */
  url: deployOrigin.replace(/\/$/, ''),
  /**
   * Scheme + host only. Next.js resolves metadata paths against `metadataBase`,
   * including its pathname, so the sub-path must live in the path and not here.
   */
  origin: new URL(deployOrigin).origin,
  /** Sub-path the site is served from (`''` on a custom root domain). */
  basePath: deployBasePath,
  tagline: 'Put your agents to work as one.',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? null,
  /**
   * Every external destination below is unconfirmed. The footer lists them as
   * "coming soon" until the product owner confirms the real address.
   */
  links: {
    github: null,
    download: null,
    docs: null,
    community: null,
    privacy: null,
    terms: null,
  },
  assets: {
    appIcon: withBasePath('/brand/crane-app-icon.png'),
    appIconSquare: withBasePath('/brand/crane-app-icon-square.png'),
    wordmark: withBasePath('/brand/crane-primary-lockup.png'),
    symbol: withBasePath('/brand/crane-symbol.png'),
  },
  ogImage: {
    zh: withBasePath('/og/og-zh.png'),
    en: withBasePath('/og/og-en.png'),
  },
  twitterHandle: null,
} as const;

export type SiteLinks = typeof siteConfig.links;
