/**
 * Single place for anything that depends on the deployment environment.
 *
 * `null` means "not confirmed yet" — the UI renders a "coming soon" label
 * instead of a dead link. Never invent a URL here.
 */

export const siteConfig = {
  name: 'Crane',
  productName: 'Crane Desktop',
  /** Set NEXT_PUBLIC_SITE_URL in production; falls back to localhost for dev. */
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ?? 'http://localhost:3000',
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
    appIcon: '/brand/crane-app-icon.png',
    appIconSquare: '/brand/crane-app-icon-square.png',
    wordmark: '/brand/crane-primary-lockup.png',
    symbol: '/brand/crane-symbol.png',
  },
  ogImage: {
    zh: '/og/og-zh.png',
    en: '/og/og-en.png',
  },
  twitterHandle: null,
} as const;

export type SiteLinks = typeof siteConfig.links;
export type SiteLinkKey = keyof SiteLinks;
