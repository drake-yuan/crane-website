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
    operatingSystem: 'Windows 10, Windows 11, macOS 14 (Apple Silicon), Linux',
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
      availability: 'https://schema.org/InStock',
      description:
        locale === 'zh'
          ? 'Crane 0.1.0 正式发布：Windows x64、macOS Apple Silicon（ARM64）与 Linux x64 安装包可从官方下载页获取，均未签名，macOS DMG 未公证。'
          : 'Crane 0.1.0 public release: Windows x64, macOS Apple Silicon (ARM64) and Linux x64 installers are available from the official Download page. All builds are unsigned and the macOS DMG is not notarized.',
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
