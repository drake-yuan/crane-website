import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import '@/styles/global.css';
import { getContent } from '@/content';
import { siteConfig } from '@/config/site';
import { defaultLocale, isLocale, locales, localeMeta, localePath } from '@/i18n/config';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

type LayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Pick<LayoutProps, 'params'>): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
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
        en: '/en',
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

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#090c0b',
  colorScheme: 'dark',
};

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  const locale = rawLocale;
  const content = getContent(locale);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Crane',
    applicationCategory: 'DeveloperApplication',
    applicationSubCategory: 'AI-native software development',
    operatingSystem: 'Windows',
    description: content.meta.description,
    url: `${siteConfig.url}${localePath(locale)}`,
    inLanguage: localeMeta[locale].htmlLang,
    publisher: {
      '@type': 'Organization',
      name: 'Crane',
      logo: `${siteConfig.url}/brand/crane-app-icon-square.png`,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/PreOrder',
      description:
        locale === 'zh'
          ? '产品预览阶段，正式下载与定价尚未公布。'
          : 'Product preview stage; public download and pricing are not announced yet.',
    },
  };

  return (
    <html lang={localeMeta[locale].htmlLang}>
      <body>
        <a className="skip-link" href="#main">
          {content.nav.skipToContent}
        </a>
        <SiteHeader locale={locale} nav={content.nav} />
        {children}
        <SiteFooter content={content.footer} locale={locale} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
