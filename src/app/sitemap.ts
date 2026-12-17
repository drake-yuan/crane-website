import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { locales, localePath } from '@/i18n/config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-17');

  return locales.map((locale) => ({
    url: `${siteConfig.url}${localePath(locale)}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: locale === 'zh' ? 1 : 0.9,
    alternates: {
      languages: {
        'zh-CN': `${siteConfig.url}/`,
        en: `${siteConfig.url}/en/`,
        'x-default': `${siteConfig.url}/`,
      },
    },
  }));
}
