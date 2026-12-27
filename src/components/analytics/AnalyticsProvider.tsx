'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/config/site';
import { localePath, type Locale } from '@/i18n/config';
import {
  WEBSITE_EVENTS,
  initAnalytics,
  onConsentChange,
  readConsent,
  setConsent,
  trackEvent,
  trackPageView,
  type ConsentState,
  type WebsiteEventName,
} from '@/lib/analytics';
import styles from './Analytics.module.css';

const COPY = {
  zh: {
    text: '我们使用匿名统计了解官网访问与下载入口的使用情况。默认关闭；只有你允许后才会加载统计脚本并发送白名单事件。',
    allow: '允许匿名统计',
    deny: '拒绝',
    privacy: '隐私与遥测说明',
    regionLabel: '网站统计选择',
  },
  en: {
    text: 'We use anonymous analytics to understand visits and download entry usage. Off by default — analytics scripts load and allowlisted events are sent only after you allow it.',
    allow: 'Allow anonymous analytics',
    deny: 'Decline',
    privacy: 'Privacy & telemetry',
    regionLabel: 'Website analytics choice',
  },
} as const;

export function AnalyticsProvider({ locale }: { locale: Locale }) {
  const pathname = usePathname() || '/';
  const [mounted, setMounted] = useState(false);
  const [consent, setConsentState] = useState<ConsentState>('unset');
  const lastTrackedRef = useRef<string>('');

  useEffect(() => {
    setMounted(true);
    const current = readConsent();
    setConsentState(current);
    if (current === 'allowed') initAnalytics();
    return onConsentChange((next) => {
      setConsentState(next);
      if (next === 'allowed') initAnalytics();
    });
  }, []);

  useEffect(() => {
    if (!mounted || consent !== 'allowed') {
      lastTrackedRef.current = '';
      return;
    }
    const key = `${pathname}|${consent}`;
    if (lastTrackedRef.current === key) return;
    lastTrackedRef.current = key;
    trackPageView(pathname, siteConfig.basePath);
  }, [pathname, consent, mounted]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const element = target?.closest?.('[data-analytics-event]') as HTMLElement | null;
      if (!element) return;
      const eventName = element.dataset.analyticsEvent;
      if (!eventName || !(WEBSITE_EVENTS as readonly string[]).includes(eventName)) return;
      trackEvent(
        eventName as WebsiteEventName,
        {
          platform: element.dataset.platform,
          placement: element.dataset.placement,
          artifact: element.dataset.artifact,
          feedback_type: element.dataset.feedbackType,
        },
        siteConfig.basePath,
      );
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  if (!mounted || consent !== 'unset') return null;
  const copy = COPY[locale];

  return (
    <div className={styles.bannerWrap}>
      <div
        className={styles.banner}
        role="region"
        aria-label={copy.regionLabel}
        data-analytics-consent-banner="true"
      >
        <p className={styles.bannerText}>
          {copy.text}{' '}
          <Link href={localePath(locale, '/privacy')} className={styles.bannerLink}>
            {copy.privacy}
          </Link>
        </p>
        <div className={styles.bannerActions}>
          <button
            type="button"
            className={styles.denyButton}
            data-analytics-consent="denied"
            onClick={() => setConsent('denied')}
          >
            {copy.deny}
          </button>
          <button
            type="button"
            className={styles.allowButton}
            data-analytics-consent="allowed"
            onClick={() => setConsent('allowed')}
          >
            {copy.allow}
          </button>
        </div>
      </div>
    </div>
  );
}
