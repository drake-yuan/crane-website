import { releaseManifest } from '@/lib/release';
import type { Locale } from '@/i18n/config';

export const WEBSITE_EVENTS = [
  'page_view',
  'hero_download_click',
  'download_page_view',
  'download_click',
  'docs_view',
  'github_click',
  'feedback_start',
  'feedback_submit',
  'language_switch',
] as const;

export type WebsiteEventName = (typeof WEBSITE_EVENTS)[number];

export type ConsentState = 'allowed' | 'denied' | 'unset';

type EventProperties = {
  page?: string;
  locale?: string;
  platform?: string;
  placement?: string;
  feedback_type?: string;
  artifact?: string;
};

const CONSENT_KEY = 'crane_analytics_consent_v1';
const ANON_ID_KEY = 'crane_analytics_anon_id_v1';
const ATTRIBUTION_KEY = 'crane_analytics_attribution_v1';
const CONSENT_EVENT = 'crane:consent-changed';
const ATTRIBUTION_TTL_MS = 90 * 24 * 60 * 60 * 1000;

/**
 * Build-time public identifiers. They are public project/site ids (never
 * secrets) and are only embedded when the operator configures them at build
 * time. With no ids, the adapter is inert and sends nothing.
 */
const POSTHOG_KEY = process.env.NEXT_PUBLIC_CRANE_POSTHOG_KEY ?? '';
const POSTHOG_HOST = (
  process.env.NEXT_PUBLIC_CRANE_POSTHOG_HOST ?? 'https://eu.i.posthog.com'
).replace(/\/+$/u, '');
const BAIDU_SITE_ID = process.env.NEXT_PUBLIC_CRANE_BAIDU_SITE_ID ?? '';

const SAFE_KEY = /^phc_[A-Za-z0-9]+$/u;
const SAFE_HOST = /^https:\/\/[a-z0-9.-]+(?::\d+)?$/u;
const SAFE_BAIDU_ID = /^[a-fA-F0-9]{16,64}$/u;
const SAFE_PROPERTY = /^[A-Za-z0-9 _./:-]{1,160}$/u;

function hasWindow(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function analyticsProviderStatus(): { posthog: boolean; baidu: boolean } {
  return {
    posthog: SAFE_KEY.test(POSTHOG_KEY) && SAFE_HOST.test(POSTHOG_HOST),
    baidu: SAFE_BAIDU_ID.test(BAIDU_SITE_ID),
  };
}

function readStorage(key: string): string | null {
  if (!hasWindow()) return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string | null): void {
  if (!hasWindow()) return;
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable in locked-down browsers; tracking degrades to off.
  }
}

export function readConsent(): ConsentState {
  const value = readStorage(CONSENT_KEY);
  if (value === 'allowed' || value === 'denied') return value;
  return 'unset';
}

function safeValue(value: string | undefined | null): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 160) return undefined;
  return SAFE_PROPERTY.test(trimmed) ? trimmed : undefined;
}

function loadAttribution(): { campaign?: string; referrer?: string } {
  const raw = readStorage(ATTRIBUTION_KEY);
  if (!raw) return captureAttribution();
  try {
    const parsed = JSON.parse(raw) as {
      campaign?: string;
      referrer?: string;
      expiresAt?: number;
    };
    if (!parsed.expiresAt || parsed.expiresAt < Date.now()) {
      writeStorage(ATTRIBUTION_KEY, null);
      return captureAttribution();
    }
    return {
      campaign: safeValue(parsed.campaign),
      referrer: safeValue(parsed.referrer),
    };
  } catch {
    writeStorage(ATTRIBUTION_KEY, null);
    return captureAttribution();
  }
}

function captureAttribution(): { campaign?: string; referrer?: string } {
  if (!hasWindow() || readConsent() !== 'allowed') return {};
  const params = new URLSearchParams(window.location.search);
  const source = safeValue(params.get('utm_source'));
  const campaignName = safeValue(params.get('utm_campaign'));
  const campaign = [source, campaignName].filter(Boolean).join(' / ') || undefined;

  let referrer: string | undefined;
  try {
    if (document.referrer) {
      const ref = new URL(document.referrer);
      if (ref.hostname && ref.hostname !== window.location.hostname) {
        referrer = safeValue(ref.hostname);
      }
    }
  } catch {
    referrer = undefined;
  }

  const attribution = { campaign, referrer };
  if (campaign || referrer) {
    writeStorage(
      ATTRIBUTION_KEY,
      JSON.stringify({ ...attribution, expiresAt: Date.now() + ATTRIBUTION_TTL_MS }),
    );
  }
  return attribution;
}

function ensureAnonymousId(): string {
  const existing = readStorage(ANON_ID_KEY);
  if (existing && /^[a-f0-9-]{20,40}$/u.test(existing)) return existing;
  const generated =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `anon-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
  writeStorage(ANON_ID_KEY, generated);
  return generated;
}

function ensureBaiduScript(): void {
  if (!hasWindow() || !analyticsProviderStatus().baidu) return;
  const id = `crane-baidu-analytics`;
  if (document.getElementById(id)) return;
  const trackerWindow = window as unknown as { _hmt?: Array<Array<string | number>> };
  trackerWindow._hmt = trackerWindow._hmt ?? [];
  const script = document.createElement('script');
  script.id = id;
  script.async = true;
  script.src = `https://hm.baidu.com/hm.js?${BAIDU_SITE_ID}`;
  document.head.appendChild(script);
}

export function initAnalytics(): void {
  if (!hasWindow() || readConsent() !== 'allowed') return;
  ensureAnonymousId();
  loadAttribution();
  ensureBaiduScript();
}

export function setConsent(value: 'allowed' | 'denied'): void {
  if (!hasWindow()) return;
  writeStorage(CONSENT_KEY, value);
  if (value === 'denied') {
    writeStorage(ANON_ID_KEY, null);
    writeStorage(ATTRIBUTION_KEY, null);
  } else {
    ensureAnonymousId();
    captureAttribution();
    ensureBaiduScript();
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

export function onConsentChange(listener: (state: ConsentState) => void): () => void {
  if (!hasWindow()) return () => undefined;
  const handler = (event: Event) => {
    listener((event as CustomEvent<ConsentState>).detail ?? readConsent());
  };
  const storageHandler = (event: StorageEvent) => {
    if (event.key === CONSENT_KEY) listener(readConsent());
  };
  window.addEventListener(CONSENT_EVENT, handler);
  window.addEventListener('storage', storageHandler);
  return () => {
    window.removeEventListener(CONSENT_EVENT, handler);
    window.removeEventListener('storage', storageHandler);
  };
}

/**
 * Strip the deployment base path and locale prefix so `page` is a stable route
 * key such as `/download` or `/docs`, with locale carried separately.
 */
export function routeContext(
  pathname: string,
  basePath: string,
): {
  page: string;
  locale: Locale;
  localizedPath: string;
} {
  let localizedPath = pathname || '/';
  if (basePath && localizedPath.startsWith(basePath)) {
    localizedPath = localizedPath.slice(basePath.length) || '/';
  }
  if (!localizedPath.startsWith('/')) localizedPath = `/${localizedPath}`;
  localizedPath = localizedPath.replace(/\/+$/u, '') || '/';
  const isEnglish = localizedPath === '/en' || localizedPath.startsWith('/en/');
  const page = isEnglish ? localizedPath.slice(3) || '/' : localizedPath;
  return { page: page === '' ? '/' : page, locale: isEnglish ? 'en' : 'zh', localizedPath };
}

type BaseEventProperties = Record<string, string | number | boolean | null>;

function buildProperties(
  event: WebsiteEventName,
  overrides: EventProperties,
  basePath: string,
): BaseEventProperties {
  const context = routeContext(window.location.pathname, basePath);
  const attribution = loadAttribution();
  const properties: BaseEventProperties = {
    page: safeValue(overrides.page) ?? context.page,
    locale: safeValue(overrides.locale) ?? context.locale,
    app_version: releaseManifest.version,
    event_id: createEventId(),
  };
  if (attribution.campaign) properties.campaign = attribution.campaign;
  if (attribution.referrer) properties.referrer = attribution.referrer;

  const platform = safeValue(overrides.platform);
  if (platform) properties.platform = platform;
  const placement = safeValue(overrides.placement);
  if (placement) properties.placement = placement;
  const feedbackType = safeValue(overrides.feedback_type);
  if (feedbackType) properties.feedback_type = feedbackType;
  const artifact = safeValue(overrides.artifact);
  if (artifact) properties.artifact = artifact;
  return properties;
}

function createEventId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `evt-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function sendPostHog(event: WebsiteEventName, properties: BaseEventProperties): void {
  if (!analyticsProviderStatus().posthog) return;
  const payload = {
    api_key: POSTHOG_KEY,
    event,
    properties: {
      ...properties,
      distinct_id: ensureAnonymousId(),
      $lib: 'crane-website',
    },
    timestamp: new Date().toISOString(),
  };
  void fetch(`${POSTHOG_HOST}/capture/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    credentials: 'omit',
    keepalive: true,
    mode: 'cors',
  }).catch(() => {
    // Analytics is best-effort and must never block navigation or product use.
  });
}

function sendBaiduPageView(localizedPath: string): void {
  if (!analyticsProviderStatus().baidu) return;
  const tracker = (
    window as unknown as {
      _hmt?: Array<Array<string | number>>;
      _hmtLoaded?: boolean;
    }
  )._hmt;
  if (!Array.isArray(tracker)) return;
  tracker.push(['_trackPageview', localizedPath]);
}

/**
 * Send one allowlisted product event. Never accepts free-form properties and
 * never runs without explicit consent.
 */
export function trackEvent(
  event: WebsiteEventName,
  overrides: EventProperties = {},
  basePath = '',
): void {
  if (!hasWindow() || readConsent() !== 'allowed') return;
  if (!(WEBSITE_EVENTS as readonly string[]).includes(event)) return;

  const properties = buildProperties(event, overrides, basePath);
  sendPostHog(event, properties);
  if (event === 'page_view') {
    const context = routeContext(window.location.pathname, basePath);
    sendBaiduPageView(context.localizedPath);
  }
}

export function trackPageView(pathname: string, basePath: string): void {
  const context = routeContext(pathname, basePath);
  trackEvent('page_view', { page: context.page, locale: context.locale }, basePath);
  if (context.page === '/download') {
    trackEvent('download_page_view', { page: context.page, locale: context.locale }, basePath);
  }
  if (context.page === '/docs') {
    trackEvent('docs_view', { page: context.page, locale: context.locale }, basePath);
  }
}
