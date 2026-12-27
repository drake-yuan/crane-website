import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { locales, localePath } from '@/i18n/config';

export const dynamic = 'force-static';

const ROUTES: Array<{ path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }> = [
  { path: '/', priority: 1, changeFrequency: 'monthly' },
  { path: '/download', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/docs', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/feedback', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/privacy', priority: 0.4, changeFrequency: 'monthly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-27');

  return ROUTES.flatMap((route) =>
    locales.map((locale) => ({
      url: `${siteConfig.url}${localePath(locale, route.path)}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: locale === 'zh' ? route.priority : Math.max(0.1, route.priority - 0.1),
      alternates: {
        languages: {
          'zh-CN': `${siteConfig.url}${localePath('zh', route.path)}`,
          en: `${siteConfig.url}${localePath('en', route.path)}`,
          'x-default': `${siteConfig.url}${localePath('zh', route.path)}`,
        },
      },
    })),
  );
}
