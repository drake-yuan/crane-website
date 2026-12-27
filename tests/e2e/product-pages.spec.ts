import { test, expect, type BrowserContext, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

type CapturedEvent = {
  event: string;
  properties: Record<string, unknown>;
  api_key?: string;
  timestamp?: string;
};

type ManifestArtifact = {
  platform: string;
  architecture: string;
  filename: string;
  sizeBytes: number;
  sha256: string;
  downloadUrl: string | null;
};

type Manifest = {
  version: string;
  artifacts: ManifestArtifact[];
};

const manifest = JSON.parse(
  readFileSync(join(process.cwd(), 'src/content/release-manifest.json'), 'utf8'),
) as Manifest;
const windowsArtifact = manifest.artifacts.find(
  (artifact) => artifact.platform === 'windows' && artifact.architecture === 'x64',
);

const ALLOWED_PROPERTY_KEYS = new Set([
  'page',
  'locale',
  'app_version',
  'event_id',
  'platform',
  'placement',
  'feedback_type',
  'artifact',
  'campaign',
  'referrer',
  'distinct_id',
  '$lib',
]);

const ANALYTICS_EXPECTED = Boolean(process.env.NEXT_PUBLIC_CRANE_POSTHOG_KEY);

async function collectPosthog(context: BrowserContext): Promise<CapturedEvent[]> {
  const events: CapturedEvent[] = [];
  await context.route('https://eu.i.posthog.com/**', async (route) => {
    try {
      const payload = route.request().postDataJSON() as CapturedEvent;
      if (payload && typeof payload.event === 'string') events.push(payload);
    } catch {
      // Ignore malformed payloads; the test assertions will catch missing events.
    }
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ status: 1 }),
    });
  });
  return events;
}

async function waitForEvent(
  events: CapturedEvent[],
  name: string,
  predicate: (event: CapturedEvent) => boolean = () => true,
  timeoutMs = 5000,
): Promise<CapturedEvent> {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    const found = events.find((event) => event.event === name && predicate(event));
    if (found) return found;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  throw new Error(
    `Timed out waiting for event "${name}". Saw: ${events.map((event) => event.event).join(', ') || '(none)'}`,
  );
}

function assertSafeEvent(event: CapturedEvent): void {
  expect(event.properties.page).toBeTruthy();
  expect(event.properties.locale === 'zh' || event.properties.locale === 'en').toBe(true);
  expect(event.properties.app_version).toBe(manifest.version);
  expect(typeof event.properties.event_id).toBe('string');
  for (const key of Object.keys(event.properties)) {
    expect(ALLOWED_PROPERTY_KEYS.has(key), `unexpected analytics property: ${key}`).toBe(true);
  }
}

async function collectConsoleErrors(page: Page): Promise<string[]> {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  return errors;
}

const ROUTES: Array<{ path: string; lang: string; docs: boolean }> = [
  { path: '/', lang: 'zh-CN', docs: false },
  { path: '/download/', lang: 'zh-CN', docs: false },
  { path: '/docs/', lang: 'zh-CN', docs: true },
  { path: '/feedback/', lang: 'zh-CN', docs: false },
  { path: '/privacy/', lang: 'zh-CN', docs: false },
  { path: '/en/', lang: 'en', docs: false },
  { path: '/en/download/', lang: 'en', docs: false },
  { path: '/en/docs/', lang: 'en', docs: true },
  { path: '/en/feedback/', lang: 'en', docs: false },
  { path: '/en/privacy/', lang: 'en', docs: false },
];

const DOC_SECTION_IDS = [
  'introduction',
  'installation',
  'quick-start',
  'system-requirements',
  'agent-setup',
  'agent-compatibility',
  'create-your-first-task',
  'task-lifecycle',
  'builder-reviewer',
  'review-fix-re-review',
  'diff-delivery',
  'troubleshooting',
  'privacy-telemetry',
  'faq',
];

test.describe('Beta 0.1 product pages', () => {
  test('all bilingual routes return 200 with valid metadata and no console errors', async ({
    page,
  }) => {
    for (const route of ROUTES) {
      const errors = await collectConsoleErrors(page);
      const response = await page.goto(route.path);
      expect(response?.status(), `status for ${route.path}`).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', route.lang);
      await expect(page.locator('h1')).toHaveCount(1);

      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      const expectedSuffix = route.path.replace(/\/$/u, '') || '';
      expect(canonical, `canonical for ${route.path}`).toContain(expectedSuffix || '/');
      expect(canonical).toMatch(/\/$/u);

      const languages = await page
        .locator('link[rel="alternate"][hreflang]')
        .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('hreflang')));
      expect(languages).toEqual(expect.arrayContaining(['zh-CN', 'en', 'x-default']));
      expect(errors, `console errors on ${route.path}`).toEqual([]);
    }
  });

  test('homepage hero exposes Windows download, docs, GitHub, real screenshot and macOS pending state', async ({
    page,
  }) => {
    await page.goto('/');
    const hero = page.locator('#top');
    const windowsCta = hero.getByRole('link', { name: '下载 Crane（Windows）' }).first();
    await expect(windowsCta).toBeVisible();
    await expect(windowsCta).toHaveAttribute('href', '/download/');
    await expect(windowsCta).toHaveAttribute('data-analytics-event', 'hero_download_click');

    const docsCta = hero.getByRole('link', { name: '阅读文档' }).first();
    await expect(docsCta).toHaveAttribute('href', '/docs/');

    const github = hero.getByRole('link', { name: /GitHub/u });
    await expect(github).toHaveAttribute('href', 'https://github.com/drake-yuan/crane-website');
    await expect(github).toHaveAttribute('data-analytics-event', 'github_click');

    await expect(hero.getByText('macOS ARM64 · 即将开放')).toBeVisible();
    await expect(hero.getByRole('link', { name: '下载 macOS 版' })).toHaveCount(0);

    const realShot = hero.locator(`img[src*="agents-real"]`);
    await expect(realShot).toHaveCount(1);
    await expect(realShot).toHaveAttribute('alt', /真实 Host 截图/u);
    const imageLoaded = await realShot.evaluate(
      (img) => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0,
    );
    expect(imageLoaded).toBe(true);

    await expect(page.locator('[data-analytics-consent-banner]')).toBeVisible();
    await page.goto('/en/');
    const enHero = page.locator('#top');
    await expect(
      enHero.getByRole('link', { name: 'Download Crane (Windows)' }).first(),
    ).toHaveAttribute('href', '/en/download/');
    await expect(enHero.getByText('macOS ARM64 · Coming soon')).toBeVisible();
  });

  test('download page is manifest-driven, exposes SHA-256, and never renders a fake download URL', async ({
    page,
  }) => {
    expect(windowsArtifact).toBeTruthy();
    const artifact = windowsArtifact as ManifestArtifact;
    await page.goto('/download/');

    await expect(page.locator('h1')).toContainText('下载 Crane Beta 0.1');
    const text = await page.locator('main').innerText();
    expect(text).toContain(manifest.version);
    expect(text).toContain(artifact.filename);
    expect(text).toContain(artifact.sha256);
    expect(text).toContain('未签名');
    expect(text).toContain('受控测试包');
    expect(text).toContain('不适用（Windows）');
    expect(text).toContain('已完成真实安装与启动验证');
    expect(text).toContain('macOS ARM64');
    expect(text).toContain('即将开放');

    // Both platform actions are non-links while downloadUrl is null / macOS has no artifact.
    expect(await page.locator('a[href$=".exe"]').count()).toBe(0);
    expect(await page.locator('a[href$=".dmg"]').count()).toBe(0);
    await expect(page.getByRole('link', { name: '下载 Windows x64 安装包' })).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'macOS 版本即将开放' })).toHaveCount(0);
    await expect(page.locator('[aria-disabled="true"]')).toHaveCount(2);
    await expect(page.locator('[data-analytics-event="download_click"]')).toHaveCount(0);

    await expect(page.locator('#install-title')).toBeVisible();
    await expect(page.locator('#requirements-title')).toBeVisible();

    await page.goto('/en/download/');
    await expect(page.locator('h1')).toContainText('Download Crane Beta 0.1');
    const enText = await page.locator('main').innerText();
    expect(enText).toContain('Coming soon');
    expect(enText).toContain('Unsigned');
    expect(await page.locator('a[href$=".exe"]').count()).toBe(0);
  });

  test('docs page covers all 14 sections with working TOC anchors and loaded screenshots', async ({
    page,
  }) => {
    for (const path of ['/docs/', '/en/docs/']) {
      await page.goto(path);
      for (const id of DOC_SECTION_IDS) {
        await expect(page.locator(`#${id}`), `section #${id} on ${path}`).toHaveCount(1);
      }
      const toc = page.locator('nav[aria-label="本页目录"], nav[aria-label="On this page"]');
      await expect(toc.locator('a')).toHaveCount(DOC_SECTION_IDS.length);
      const missingAnchors = await toc
        .locator('a')
        .evaluateAll((links) =>
          links
            .map((link) => link.getAttribute('href') ?? '')
            .filter((href) => !href.startsWith('#') || !document.querySelector(href)),
        );
      expect(missingAnchors).toEqual([]);

      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(800);
      const broken = await page.evaluate(() =>
        Array.from(document.images)
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.currentSrc || img.src),
      );
      expect(broken).toEqual([]);
      const missingAlt = await page.evaluate(() =>
        Array.from(document.querySelectorAll('main img'))
          .filter((img) => !img.alt)
          .map((img) => img.src),
      );
      expect(missingAlt).toEqual([]);

      const body = await page.locator('main').innerText();
      expect(body).toContain('REVIEWER_SECURITY_PARTIAL');
      expect(body).toContain('CodeBuddy CLI');
    }
  });

  test('feedback form previews, validates, creates a real GitHub Issue draft and confirms success', async ({
    page,
    context,
  }) => {
    await context.route('https://github.com/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'text/html; charset=utf-8',
        body: '<!doctype html><html><body><h1>GitHub Issue stub</h1></body></html>',
      });
    });
    const events = await collectPosthog(context);

    await page.goto('/feedback/');
    await page.locator('[data-analytics-consent="allowed"]').click();
    await expect(page.locator('[data-analytics-consent-banner]')).toHaveCount(0);

    await page.locator('[data-feedback-submit]').click();
    await expect(page.getByText('请填写标题（3–120 个字符）。')).toBeVisible();
    await expect(page.locator('[data-feedback-success]')).toHaveCount(0);

    await page.locator('#feedback-title').fill('Preview test issue');
    await page
      .locator('#feedback-description')
      .fill('Task fails when verifying. SECRET-DESCRIPTION-MARKER');
    await page.locator('#feedback-contact').fill('secret-contact@example.com');
    await page.locator('#feedback-diagnostics').fill('log excerpt SECRET-DIAGNOSTIC-MARKER');
    await page.locator('#feedback-os').selectOption('Windows 11');
    await page.locator('#feedback-arch').selectOption('x64');

    await page.getByRole('button', { name: '预览将提交的 Issue 内容' }).click();
    const preview = page.locator('#feedback-preview');
    await expect(preview).toBeVisible();
    await expect(preview).toContainText('[Bug] Preview test issue');
    await expect(preview).toContainText('SECRET-DESCRIPTION-MARKER');

    const pagePromise = context.waitForEvent('page');
    await page.locator('[data-feedback-submit]').click();
    const popup = await pagePromise;
    await popup.waitForLoadState('domcontentloaded');
    await expect(page.locator('[data-feedback-success]')).toBeVisible();
    await expect(page.locator('[data-feedback-success]')).toContainText('已打开 GitHub Issue 表单');

    const issueUrl = popup.url();
    expect(issueUrl.startsWith('https://github.com/drake-yuan/crane-website/issues/new?')).toBe(
      true,
    );
    const parsed = new URL(issueUrl);
    expect(parsed.searchParams.get('title')).toBe('[Bug] Preview test issue');
    const issueBody = parsed.searchParams.get('body') ?? '';
    expect(issueBody).toContain('Crane version: 0.1.0');
    expect(issueBody).toContain('OS: Windows 11');
    expect(issueBody).toContain('Architecture: x64');
    expect(issueBody).toContain('secret-contact@example.com');
    expect(issueBody).toContain('SECRET-DIAGNOSTIC-MARKER');
    expect(issueBody).toContain('No diagnostics or attachments were uploaded automatically.');
    await popup.close();

    await expect(
      page.locator('[data-feedback-success] a[href^="https://github.com/"]'),
    ).toHaveAttribute('href', /issues\/new\?title=/u);

    if (ANALYTICS_EXPECTED) {
      await waitForEvent(events, 'feedback_start');
      const submitEvent = await waitForEvent(events, 'feedback_submit');
      assertSafeEvent(submitEvent);
      expect(submitEvent.properties.feedback_type).toBe('bug');
      const serialized = JSON.stringify(events);
      expect(serialized).not.toContain('SECRET-DESCRIPTION-MARKER');
      expect(serialized).not.toContain('SECRET-DIAGNOSTIC-MARKER');
      expect(serialized).not.toContain('secret-contact@example.com');
      expect(serialized).not.toContain('Preview test issue');
    }
  });

  test('every product page avoids horizontal overflow at the current viewport', async ({
    page,
  }) => {
    for (const route of ROUTES) {
      await page.goto(route.path);
      await page.waitForLoadState('networkidle');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `overflow on ${route.path}`).toBeLessThanOrEqual(0);
    }
  });
});

test.describe('Website analytics consent & funnel', () => {
  test.skip(!ANALYTICS_EXPECTED, 'Requires a test PostHog public key at build time');

  test('sends nothing before consent, records the allowlisted funnel after opt-in, and stops after withdrawal', async ({
    page,
    context,
    isMobile,
  }) => {
    test.skip(isMobile, 'Desktop funnel flow');
    await context.route('https://github.com/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'text/html; charset=utf-8',
        body: '<!doctype html><html><body><h1>GitHub Issue stub</h1></body></html>',
      });
    });
    const events = await collectPosthog(context);

    await page.goto('/');
    await page.waitForTimeout(400);
    expect(events).toEqual([]);
    await expect(page.locator('[data-analytics-consent-banner]')).toBeVisible();
    expect(
      await page.evaluate(() => localStorage.getItem('crane_analytics_anon_id_v1')),
    ).toBeNull();

    await page.locator('[data-analytics-consent="allowed"]').click();
    await expect(page.locator('[data-analytics-consent-banner]')).toHaveCount(0);
    const firstView = await waitForEvent(
      events,
      'page_view',
      (event) => event.properties.page === '/',
    );
    assertSafeEvent(firstView);
    expect(firstView.properties.locale).toBe('zh');

    await page.locator('#top a[data-analytics-event="hero_download_click"]').first().click();
    await expect(page).toHaveURL(/\/download\/$/u);
    const heroClick = await waitForEvent(events, 'hero_download_click');
    assertSafeEvent(heroClick);
    expect(heroClick.properties.placement).toBeUndefined();
    await waitForEvent(events, 'download_page_view');
    await waitForEvent(events, 'page_view', (event) => event.properties.page === '/download');
    expect(events.some((event) => event.event === 'download_click')).toBe(false);

    await page.locator('header nav a', { hasText: '文档' }).first().click();
    await expect(page).toHaveURL(/\/docs\/$/u);
    await waitForEvent(events, 'docs_view');
    await waitForEvent(events, 'page_view', (event) => event.properties.page === '/docs');

    await page.evaluate(() => {
      const link = document.querySelector(
        'a[data-analytics-event="github_click"]',
      ) as HTMLAnchorElement | null;
      if (!link) throw new Error('github link missing');
      link.addEventListener('click', (event) => event.preventDefault());
      link.click();
    });
    const githubClick = await waitForEvent(events, 'github_click');
    assertSafeEvent(githubClick);

    await page.locator('header a[data-analytics-event="language_switch"]').first().click();
    await expect(page).toHaveURL(/\/en\/docs\/$/u);
    const langEvent = await waitForEvent(events, 'language_switch');
    assertSafeEvent(langEvent);
    expect(langEvent.properties.platform).toBe('en');
    await waitForEvent(
      events,
      'page_view',
      (event) => event.properties.page === '/docs' && event.properties.locale === 'en',
    );

    await page.goto('/feedback/');
    await page.locator('#feedback-title').fill('Analytics funnel test');
    await page.locator('#feedback-description').fill('Checks that description is never sent.');
    await page.locator('#feedback-diagnostics').fill('ANALYTICS-PRIVATE-MARKER');
    const popupPromise = context.waitForEvent('page');
    await page.locator('[data-feedback-submit]').click();
    const popup = await popupPromise;
    await popup.waitForLoadState('domcontentloaded');
    await popup.close();
    await waitForEvent(events, 'feedback_start');
    const feedbackSubmit = await waitForEvent(events, 'feedback_submit');
    assertSafeEvent(feedbackSubmit);
    const serialized = JSON.stringify(events);
    expect(serialized).not.toContain('ANALYTICS-PRIVATE-MARKER');
    expect(serialized).not.toContain('Analytics funnel test');

    for (const event of events) assertSafeEvent(event);
    for (const expected of [
      'page_view',
      'hero_download_click',
      'download_page_view',
      'docs_view',
      'github_click',
      'language_switch',
      'feedback_start',
      'feedback_submit',
    ]) {
      expect(
        events.some((event) => event.event === expected),
        `missing ${expected}`,
      ).toBe(true);
    }

    await page.goto('/privacy/');
    await page.locator('[data-analytics-controls] [data-analytics-consent="denied"]').click();
    await expect(page.locator('[data-analytics-controls]')).toContainText('已拒绝统计');
    expect(
      await page.evaluate(() => localStorage.getItem('crane_analytics_anon_id_v1')),
    ).toBeNull();
    const countAfterDeny = events.length;
    await page.goto('/');
    await page.waitForTimeout(500);
    expect(events.length).toBe(countAfterDeny);
    await expect(page.locator('[data-analytics-consent-banner]')).toHaveCount(0);
  });

  test('declining sends nothing and navigation still reaches the download page', async ({
    page,
    context,
    isMobile,
  }) => {
    test.skip(isMobile, 'Desktop consent flow');
    const events = await collectPosthog(context);
    await page.goto('/');
    await page.locator('[data-analytics-consent="denied"]').click();
    await expect(page.locator('[data-analytics-consent-banner]')).toHaveCount(0);
    await page.locator('#top a[data-analytics-event="hero_download_click"]').first().click();
    await expect(page).toHaveURL(/\/download\/$/u);
    await page.waitForTimeout(400);
    expect(events).toEqual([]);
    expect(await page.evaluate(() => localStorage.getItem('crane_analytics_consent_v1'))).toBe(
      'denied',
    );
    expect(
      await page.evaluate(() => localStorage.getItem('crane_analytics_anon_id_v1')),
    ).toBeNull();
  });

  test('analytics delivery failure never blocks navigation', async ({
    page,
    context,
    isMobile,
  }) => {
    test.skip(isMobile, 'Desktop consent flow');
    test.skip(!ANALYTICS_EXPECTED, 'Requires a test PostHog public key at build time');
    await context.route('https://eu.i.posthog.com/**', (route) => route.abort('failed'));
    await page.goto('/');
    await page.locator('[data-analytics-consent="allowed"]').click();
    await page.locator('#top a[data-analytics-event="hero_download_click"]').first().click();
    await expect(page).toHaveURL(/\/download\/$/u);
    await expect(page.locator('h1')).toContainText('下载 Crane Beta 0.1');
  });
});
