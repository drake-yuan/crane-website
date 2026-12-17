import type { ReactNode } from 'react';
import { siteConfig } from '@/config/site';
import { getContent } from '@/content';
import type { Locale } from '@/i18n/config';
import { localePath } from '@/i18n/config';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

/**
 * Shared page chrome for both locale roots: skip link, header, footer and the
 * JSON-LD payload. The surrounding `<html lang>` lives in each root layout.
 */
export function SiteChrome({ locale, children }: { locale: Locale; children: ReactNode }) {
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
    inLanguage: locale === 'zh' ? 'zh-CN' : 'en',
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
    <>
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
    </>
  );
}
