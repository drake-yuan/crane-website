import type { Metadata, Viewport } from 'next';
import { getContent } from '@/content';
import { siteConfig } from '@/config/site';
import { localeMeta, localePath, type Locale } from '@/i18n/config';
import { assetPath } from '@/lib/asset';

/**
 * Per-locale metadata. Both root layouts call this with a fixed locale, so the
 * HTML lang attribute, canonical URL, hreflang and Open Graph data stay in sync.
 */
export function buildMetadata(locale: Locale): Metadata {
  const content = getContent(locale);
  // Absolute URLs resolve against `metadataBase`; the sub-path has to be part of
  // the path itself because the site is served from `/crane-website/`.
  const canonical = assetPath(localePath(locale));
  const ogImage = siteConfig.ogImage[locale];

  return {
    metadataBase: new URL(siteConfig.origin),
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
        'zh-CN': assetPath(localePath('zh')),
        en: assetPath(localePath('en')),
        'x-default': assetPath(localePath('zh')),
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
        { url: assetPath('/favicon.ico'), sizes: 'any' },
        { url: assetPath('/icons/icon-192.png'), type: 'image/png', sizes: '192x192' },
        { url: assetPath('/icons/icon-512.png'), type: 'image/png', sizes: '512x512' },
      ],
      apple: [{ url: assetPath('/icons/apple-touch-icon.png'), sizes: '180x180' }],
    },
    manifest: assetPath('/manifest.webmanifest'),
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export function buildPageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const canonical = assetPath(localePath(locale, path));
  const zhPath = assetPath(localePath('zh', path));
  const enPath = assetPath(localePath('en', path));
  const ogImage = siteConfig.ogImage[locale];

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        'zh-CN': zhPath,
        en: enPath,
        'x-default': zhPath,
      },
    },
    openGraph: {
      type: 'website',
      siteName: siteConfig.name,
      title,
      description,
      url: canonical,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: [localeMeta[locale === 'zh' ? 'en' : 'zh'].ogLocale],
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export const viewportConfig: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#090c0b',
  colorScheme: 'dark',
};
