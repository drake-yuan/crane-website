import type { ReactNode } from 'react';
import { siteConfig } from '@/config/site';
import { getContent } from '@/content';
import type { Locale } from '@/i18n/config';
import { localePath } from '@/i18n/config';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { AnalyticsProvider } from '@/components/analytics/AnalyticsProvider';
import { releaseManifest } from '@/lib/release';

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
    operatingSystem: 'Windows 10, Windows 11',
    softwareVersion: releaseManifest.version,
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
          ? 'Controlled Beta 0.1：Windows x64 受控测试包；公开发布审批完成前不提供公开下载链接，macOS 版本待真机验证。'
          : 'Controlled Beta 0.1: controlled-test build for Windows x64; no public download link until release approval, macOS pending real-device verification.',
    },
  };

  return (
    <>
      <a className="skip-link" href="#main">
        {content.nav.skipToContent}
      </a>
      <SiteHeader locale={locale} nav={content.nav} />
      {children}
      {/* Bottom-docked privacy toast: geometry keeps the Hero CTA unobstructed. */}
      <AnalyticsProvider locale={locale} />
      <SiteFooter content={content.footer} locale={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
