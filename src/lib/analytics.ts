import { releaseManifest } from '@/lib/release';
import type { Locale } from '@/i18n/config';

export const WEBSITE_EVENTS = [
  'page_view',
  'hero_download_click',
  'download_page_view',
  'platform_recommended',
  'platform_selected',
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
  architecture?: string;
  availability_status?: string;
  version?: string;
  placement?: string;
  feedback_type?: string;
  artifact?: string;
};

const CONSENT_KEY = 'crane_analytics_consent_v1';
const ANON_ID_KEY = 'crane_analytics_anon_id_v1';
const SESSION_ID_KEY = 'crane_analytics_session_id_v1';
const ATTRIBUTION_KEY = 'crane_analytics_attribution_v1';
const CONSENT_EVENT = 'crane:consent-changed';
const ATTRIBUTION_TTL_MS = 90 * 24 * 60 * 60 * 1000;

/**
 * Build-time configuration. The identifiers are public project/site ids (never
 * secrets) and are only embedded when the operator configures them at build
 * time. Each provider also needs its explicit switch (`*_ENABLED=true`) so a
 * deployment can carry a key without loading the provider.
 *
 * Product decision for this release: PostHog Cloud EU is the single enabled
 * website analytics provider (one website, one analytics provider, one
 * consent). The Baidu Analytics adapter is **retained** in this file for a
 * possible China deployment, but it is hard-disabled at runtime
 * (`BAIDU_RUNTIME_ENABLED = false`): even if the env vars are set by mistake,
 * no `hm.js` script loads, no `_hmt` queue is created and nothing is sent.
 * Re-enabling it requires a deliberate code change plus a privacy review.
 */
function envFlag(value: string | undefined): boolean {
  return value?.trim().toLowerCase() === 'true';
}

const POSTHOG_ENABLED = envFlag(process.env.NEXT_PUBLIC_CRANE_POSTHOG_ENABLED);
const POSTHOG_KEY = process.env.NEXT_PUBLIC_CRANE_POSTHOG_KEY ?? '';
const POSTHOG_HOST = (
  process.env.NEXT_PUBLIC_CRANE_POSTHOG_HOST ?? 'https://eu.i.posthog.com'
).replace(/\/+$/u, '');
const BAIDU_ENABLED = envFlag(process.env.NEXT_PUBLIC_CRANE_BAIDU_ENABLED);
const BAIDU_SITE_ID = process.env.NEXT_PUBLIC_CRANE_BAIDU_SITE_ID ?? '';
/** Retained adapter, intentionally switched off for this release. */
const BAIDU_RUNTIME_ENABLED: boolean = false;

const SAFE_KEY = /^phc_[A-Za-z0-9]+$/u;
const SAFE_HOST = /^https:\/\/[a-z0-9.-]+(?::\d+)?$/u;
const SAFE_BAIDU_ID = /^[a-fA-F0-9]{16,64}$/u;
const SAFE_PROPERTY = /^[A-Za-z0-9 _./:-]{1,160}$/u;

function hasWindow(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

/**
 * A provider is active only when it is explicitly enabled AND its id is valid.
 * Baidu additionally requires the hard runtime switch above, which is off in
 * this release.
 */
export function analyticsProviderStatus(): { posthog: boolean; baidu: boolean } {
  return {
    posthog: POSTHOG_ENABLED && SAFE_KEY.test(POSTHOG_KEY) && SAFE_HOST.test(POSTHOG_HOST),
    baidu: BAIDU_RUNTIME_ENABLED && BAIDU_ENABLED && SAFE_BAIDU_ID.test(BAIDU_SITE_ID),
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

function readSessionStorage(key: string): string | null {
  if (!hasWindow() || typeof window.sessionStorage === 'undefined') return null;
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeSessionStorage(key: string, value: string | null): void {
  if (!hasWindow() || typeof window.sessionStorage === 'undefined') return;
  try {
    if (value === null) window.sessionStorage.removeItem(key);
    else window.sessionStorage.setItem(key, value);
  } catch {
    // Session storage can be unavailable in locked-down browsers; tracking degrades to off.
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

function randomUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/gu, (char) => {
    const rand = Math.floor(Math.random() * 16);
    const value = char === 'x' ? rand : (rand & 0x3) | 0x8;
    return value.toString(16);
  });
}

const UUID_V7_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/u;
const SESSION_ID_MAX_AGE_MS = 24 * 60 * 60 * 1000;

/**
 * PostHog session aggregation requires a valid UUIDv7 `$session_id` whose
 * embedded timestamp is not after the first event in the session and is less
 * than 24 hours before the last event. Generate it in the browser (no SDK).
 */
function randomUuidV7(now = Date.now()): string {
  const bytes = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const timestamp = BigInt(now);
  for (let i = 0; i < 6; i += 1) {
    bytes[i] = Number((timestamp >> BigInt(8 * (5 - i))) & 0xffn);
  }
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x70; // version 7
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80; // RFC 4122 variant
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function uuidV7Timestamp(id: string): number {
  return Number.parseInt(id.replace(/-/gu, '').slice(0, 12), 16);
}

function ensureAnonymousId(): string {
  const existing = readStorage(ANON_ID_KEY);
  if (existing && /^[a-f0-9-]{20,40}$/u.test(existing)) return existing;
  const generated = randomUuid();
  writeStorage(ANON_ID_KEY, generated);
  return generated;
}

function ensureSessionId(): string {
  const existing = readSessionStorage(SESSION_ID_KEY);
  if (
    existing &&
    UUID_V7_PATTERN.test(existing) &&
    Date.now() - uuidV7Timestamp(existing) < SESSION_ID_MAX_AGE_MS
  ) {
    return existing;
  }
  const generated = randomUuidV7();
  writeSessionStorage(SESSION_ID_KEY, generated);
  return generated;
}

type BaiduCommand = Array<string | number | boolean>;

function baiduTracker(): BaiduCommand[] | undefined {
  const tracker = (window as unknown as { _hmt?: BaiduCommand[] })._hmt;
  return Array.isArray(tracker) ? tracker : undefined;
}

/**
 * Inject the Baidu script at most once per page load. hm.js sends an automatic
 * page view for the URL it lands on; because the site is a single-page app,
 * page views are reported explicitly (`_trackPageview`) once per route, so the
 * automatic one is switched off first — otherwise the first route would be
 * counted twice (auto + manual).
 */
function ensureBaiduScript(): void {
  if (!hasWindow() || !analyticsProviderStatus().baidu) return;
  const id = `crane-baidu-analytics`;
  if (document.getElementById(id)) return;
  const trackerWindow = window as unknown as { _hmt?: BaiduCommand[] };
  trackerWindow._hmt = trackerWindow._hmt ?? [];
  trackerWindow._hmt.push(['_setAutoPageview', false]);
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
    writeSessionStorage(SESSION_ID_KEY, null);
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
  const architecture = safeValue(overrides.architecture);
  if (architecture) properties.architecture = architecture;
  const availabilityStatus = safeValue(overrides.availability_status);
  if (availabilityStatus) properties.availability_status = availabilityStatus;
  const version = safeValue(overrides.version);
  if (version) properties.version = version;
  const placement = safeValue(overrides.placement);
  if (placement) properties.placement = placement;
  const feedbackType = safeValue(overrides.feedback_type);
  if (feedbackType) properties.feedback_type = feedbackType;
  const artifact = safeValue(overrides.artifact);
  if (artifact) properties.artifact = artifact;
  return properties;
}

function createEventId(): string {
  return randomUuid();
}

type PostHogEventName = WebsiteEventName | '$pageview';

function sendPostHog(event: PostHogEventName, properties: BaseEventProperties): void {
  if (!analyticsProviderStatus().posthog) return;
  const payload = {
    api_key: POSTHOG_KEY,
    event,
    properties: {
      ...properties,
      distinct_id: ensureAnonymousId(),
      $session_id: ensureSessionId(),
      $lib: 'crane-website',
      // Anonymous event: PostHog's capture API treats events as identified by
      // default, which would create a person profile — keep the website on the
      // `identified_only` policy (no person profiles for visitors who never
      // identified themselves).
      $process_person_profile: false,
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
  const path = safeValue(localizedPath);
  if (!path) return;
  const tracker = baiduTracker();
  if (!tracker) return;
  tracker.push(['_trackPageview', path]);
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

function trackPostHogPageView(context: ReturnType<typeof routeContext>, basePath: string): void {
  if (!hasWindow() || readConsent() !== 'allowed') return;
  if (!analyticsProviderStatus().posthog) return;
  const properties = buildProperties(
    'page_view',
    { page: context.page, locale: context.locale },
    basePath,
  );
  sendPostHog('$pageview', {
    ...properties,
    $pathname: context.localizedPath,
    $host: window.location.hostname,
  });
}

export function trackPageView(pathname: string, basePath: string): void {
  const context = routeContext(pathname, basePath);
  trackEvent('page_view', { page: context.page, locale: context.locale }, basePath);
  trackPostHogPageView(context, basePath);
  if (context.page === '/download') {
    trackEvent('download_page_view', { page: context.page, locale: context.locale }, basePath);
  }
  if (context.page === '/docs') {
    trackEvent('docs_view', { page: context.page, locale: context.locale }, basePath);
  }
}
