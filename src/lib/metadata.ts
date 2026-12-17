import type { Metadata, Viewport } from 'next';
import { getContent } from '@/content';
import { siteConfig } from '@/config/site';
import { localeMeta, localePath, type Locale } from '@/i18n/config';

/**
 * Per-locale metadata. Both root layouts call this with a fixed locale, so the
 * HTML lang attribute, canonical URL, hreflang and Open Graph data stay in sync.
 */
export function buildMetadata(locale: Locale): Metadata {
  const content = getContent(locale);
  const canonical = localePath(locale);
  const ogImage = siteConfig.ogImage[locale];

  return {
    metadataBase: new URL(siteConfig.url),
    title: content.meta.title,
    description: content.meta.description,
    keywords: content.meta.keywords,
    applicationName: siteConfig.name,
    authors: [{ name: 'Crane' }],
    creator: 'Crane',
    publisher: 'Crane',
    alternates: {
      canonical,
      languages: {
        'zh-CN': '/',
        en: '/en/',
        'x-default': '/',
      },
    },
    openGraph: {
      type: 'website',
      siteName: siteConfig.name,
      title: content.meta.ogTitle,
      description: content.meta.ogDescription,
      url: canonical,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: [localeMeta[locale === 'zh' ? 'en' : 'zh'].ogLocale],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: content.meta.ogTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.meta.ogTitle,
      description: content.meta.ogDescription,
      images: [ogImage],
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icons/icon-192.png', type: 'image/png', sizes: '192x192' },
        { url: '/icons/icon-512.png', type: 'image/png', sizes: '512x512' },
      ],
      apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }],
    },
    manifest: '/manifest.webmanifest',
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewportConfig: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#090c0b',
  colorScheme: 'dark',
};
