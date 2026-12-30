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
  version: string;
  status:
    'AVAILABLE' | 'BUILD_COMPLETE_PENDING_RELEASE' | 'COMING_SOON' | 'UNSUPPORTED' | 'BLOCKED';
  fileName: string | null;
  fileSize: number | null;
  sha256: string | null;
  signatureStatus?: string;
  downloadUrl: string | null;
  releaseUrl: string | null;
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
const macosArtifact = manifest.artifacts.find(
  (artifact) => artifact.platform === 'macos' && artifact.architecture === 'arm64',
);
const linuxArtifacts = manifest.artifacts.filter(
  (artifact) => artifact.platform === 'linux' && artifact.architecture === 'x64',
);

const ALLOWED_PROPERTY_KEYS = new Set([
  'page',
  'locale',
  'app_version',
  'event_id',
  'platform',
  'architecture',
  'availability_status',
  'version',
  'placement',
  'feedback_type',
  'artifact',
  'campaign',
  'referrer',
  'distinct_id',
  '$session_id',
  '$pathname',
  '$host',
  '$lib',
  '$process_person_profile',
]);

const ANALYTICS_EXPECTED =
  process.env.NEXT_PUBLIC_CRANE_POSTHOG_ENABLED === 'true' &&
  Boolean(process.env.NEXT_PUBLIC_CRANE_POSTHOG_KEY);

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
      body: JSON.stringify({ status: 0, statusCode: 200 }),
    });
  });
  return events;
}

/**
 * Stub hm.js and record any request to it. The Baidu Analytics adapter is
 * retained but disabled in this release, so every consent flow must record
 * zero requests here. Used by every test that grants consent.
 */
async function interceptBaidu(context: BrowserContext): Promise<string[]> {
  const requests: string[] = [];
  await context.route('https://hm.baidu.com/**', async (route) => {
    requests.push(route.request().url());
    await route.fulfill({
      status: 200,
      contentType: 'application/javascript; charset=utf-8',
      body: '/* hm.js stub for tests */',
    });
  });
  return requests;
}

type BaiduCommand = Array<string | number | boolean>;

/** `null` means the `_hmt` queue was never created (adapter never initialised). */
async function readBaiduQueue(page: Page): Promise<BaiduCommand[] | null> {
  return page.evaluate(() => {
    const queue = (window as unknown as { _hmt?: BaiduCommand[] })._hmt;
    return Array.isArray(queue) ? queue : null;
  });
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
  expect(event.properties.$process_person_profile).toBe(false);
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

test.describe('Crane 0.1.0 product pages', () => {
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

  test('homepage hero exposes download, docs, GitHub, real product views and platform links', async ({
    page,
  }) => {
    await page.goto('/');
    const hero = page.locator('#top');
    const windowsCta = hero.getByRole('link', { name: '下载 Crane 0.1.0' }).first();
    await expect(windowsCta).toBeVisible();
    await expect(windowsCta).toHaveAttribute('href', '/download/');
    await expect(windowsCta).toHaveAttribute('data-analytics-event', 'hero_download_click');

    const docsCta = hero.getByRole('link', { name: '阅读文档' }).first();
    await expect(docsCta).toHaveAttribute('href', '/docs/');

    const github = hero.getByRole('link', { name: /GitHub/u });
    await expect(github).toHaveAttribute('href', 'https://github.com/drake-yuan/crane-website');
    await expect(github).toHaveAttribute('data-analytics-event', 'github_click');

    await expect(hero.getByRole('link', { name: 'macOS ARM64' })).toHaveAttribute(
      'data-platform',
      'macos',
    );
    await expect(hero.getByRole('link', { name: 'Linux x64' })).toHaveAttribute(
      'data-platform',
      'linux',
    );

    const workbench = hero.locator('img[src*="light-workbench"]');
    await expect(workbench).toBeVisible();
    await expect(workbench).toHaveAttribute('alt', /Crane Desktop 工作台/u);
    expect(
      await workbench.evaluate(
        (img) => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0,
      ),
    ).toBe(true);

    const visibleTabImages = () => hero.locator('[role="tabpanel"] img:visible');
    await expect(visibleTabImages()).toHaveCount(1);

    await hero.getByRole('tab', { name: '02 执行过程' }).click();
    const execution = hero.locator('[role="tabpanel"] img[src*="light-run"]');
    await expect(execution).toBeVisible();
    await expect(visibleTabImages()).toHaveCount(1);

    await hero.getByRole('tab', { name: '03 交付验证' }).click();
    await expect(hero.locator('[role="tabpanel"] img[src*="light-delivery"]')).toBeVisible();
    await expect(visibleTabImages()).toHaveCount(1);
    await expect(hero.getByText('Crane Desktop · Windows').first()).toBeVisible();

    await expect(page.locator('[data-analytics-consent-banner]')).toBeVisible();
    await page.goto('/en/');
    const enHero = page.locator('#top');
    await expect(
      enHero.getByRole('link', { name: 'Download Crane 0.1.0' }).first(),
    ).toHaveAttribute('href', '/en/download/');
    await expect(enHero.getByRole('link', { name: 'macOS ARM64' })).toHaveAttribute(
      'data-platform',
      'macos',
    );
    await expect(enHero.locator('[role="tabpanel"] img[src*="en-light-workbench"]')).toBeVisible();
    await expect(enHero.locator('[role="tabpanel"] img:visible')).toHaveCount(1);
    await enHero.getByRole('tab', { name: '02 Execution' }).click();
    await expect(enHero.locator('[role="tabpanel"] img[src*="en-light-run"]')).toBeVisible();
    await enHero.getByRole('tab', { name: '03 Delivery' }).click();
    await expect(enHero.locator('[role="tabpanel"] img[src*="en-light-delivery"]')).toBeVisible();
  });

  test('download page is product-facing, manifest-driven and never renders a fake download URL', async ({
    page,
  }) => {
    expect(windowsArtifact).toBeTruthy();
    const artifact = windowsArtifact as ManifestArtifact;
    const windowsAvailable = artifact.status === 'AVAILABLE' && Boolean(artifact.downloadUrl);
    const macosAvailable =
      macosArtifact?.status === 'AVAILABLE' && Boolean(macosArtifact.downloadUrl);

    await page.goto('/download/');

    await expect(page.locator('h1')).toContainText('让每一个 Agent，各司其职，协同交付。');
    await expect(page.locator('[data-availability-text]')).not.toHaveText('正在识别当前设备…');
    await page.locator('[data-platform-tab="windows"]').click();
    const text = await page.locator('main').innerText();
    const windowsSigned = artifact.status === 'AVAILABLE' && artifact.signatureStatus === 'signed';
    expect(text).toContain(manifest.version);
    expect(text).toContain(
      windowsAvailable
        ? (artifact.fileName as string)
        : artifact.status === 'BLOCKED'
          ? '当前版本暂不可下载，请稍后回到本页查看最新发布状态。'
          : 'Windows 版已完成构建，正式下载入口即将开放。',
    );
    expect(text).toContain(
      windowsSigned
        ? '当前 Windows 安装包已使用发布者代码签名'
        : '当前 Windows 安装包未使用 Windows 发布者代码签名',
    );
    expect(text).toContain('常见问题');

    // Internal engineering metadata must not appear on the product-facing page.
    const forbidden = [
      'downloadUrl = null',
      'REVIEWER_SECURITY_PARTIAL',
      '构建 Commit',
      '公证状态',
      '历史版本',
      '系统要求',
    ];
    if (!windowsAvailable) {
      forbidden.push(artifact.sha256 as string, `${artifact.fileSize}`);
    }
    for (const entry of forbidden) {
      expect(text).not.toContain(entry);
    }
    if (windowsAvailable) {
      const verifyText = await page.locator('#verify').textContent();
      expect(verifyText).toContain(artifact.sha256 as string);
    }

    if (!windowsAvailable) {
      expect(await page.locator('a[href$=".exe"]').count()).toBe(0);
      await expect(page.getByRole('link', { name: '下载 Windows x64 安装包' })).toHaveCount(0);
      await expect(page.locator('[data-analytics-event="download_click"]')).toHaveCount(0);
    }

    await page.locator('[data-platform-tab="macos"]').click();
    const macosHeadline = {
      AVAILABLE: '版本已发布，可直接下载安装。',
      BUILD_COMPLETE_PENDING_RELEASE: 'macOS 版已完成构建，正式下载入口即将开放。',
      COMING_SOON: 'macOS ARM64 版本正在准备正式发布',
      BLOCKED: '当前版本暂不可下载，请稍后回到本页查看最新发布状态。',
      UNSUPPORTED: '请选择你的操作系统，查看对应的版本与下载状态。',
    }[macosArtifact?.status ?? 'UNSUPPORTED'];
    await expect(page.locator('[data-availability-text]')).toContainText(macosHeadline);
    expect(await page.locator('a[href$=".dmg"]').count()).toBe(macosAvailable ? 1 : 0);
    if (macosAvailable) {
      await expect(page.locator('main')).toContainText('未签名');
      await expect(page.locator('main')).toContainText('未经过 Apple 公证');
    }

    await page.locator('[data-platform-tab="linux"]').click();
    for (const linuxArtifact of linuxArtifacts) {
      if (linuxArtifact.status === 'AVAILABLE' && linuxArtifact.downloadUrl) {
        const link = page.locator(`a[href="${linuxArtifact.downloadUrl}"]`);
        await expect(link).toHaveAttribute('data-analytics-event', 'download_click');
        await expect(link).toHaveAttribute('data-artifact', linuxArtifact.fileName as string);
      }
    }
    await expect(page.locator('main')).toContainText('AppImage');
    await expect(page.locator('main')).toContainText('sudo apt install');

    await expect(page.locator('#install-title')).toBeVisible();
    await expect(page.locator('#release-notes-title')).toBeVisible();
    await expect(page.locator('#faq-title')).toBeVisible();

    await page.goto('/en/download/');
    await expect(page.locator('h1')).toContainText('Put your agents to work as one.');
    await expect(page.locator('[data-availability-text]')).not.toHaveText('Detecting your device…');
    await page.locator('[data-platform-tab="windows"]').click();
    const enText = await page.locator('main').innerText();
    expect(enText).toContain(
      windowsAvailable
        ? 'Published and ready to install.'
        : artifact.status === 'BLOCKED'
          ? 'Downloads are temporarily unavailable. Check back here for the latest release status.'
          : 'Windows build complete · Awaiting public release',
    );
    expect(enText).toContain(
      windowsSigned ? 'publisher code-signing certificate' : 'Windows code-signing certificate',
    );
    expect(enText).toContain('macOS');
    expect(enText).toContain('Linux');
    expect(enText).toContain('Frequently asked questions');
    if (!windowsAvailable) {
      expect(await page.locator('a[href$=".exe"]').count()).toBe(0);
    }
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
      expect(body).toContain('Claude Code');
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
    await interceptBaidu(context);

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
    await interceptBaidu(context);

    await page.goto('/');
    await page.waitForTimeout(400);
    expect(events).toEqual([]);
    await expect(page.locator('[data-analytics-consent-banner]')).toBeVisible();
    expect(
      await page.evaluate(() => localStorage.getItem('crane_analytics_anon_id_v1')),
    ).toBeNull();
    expect(
      await page.evaluate(() => sessionStorage.getItem('crane_analytics_session_id_v1')),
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
    const firstStandardView = await waitForEvent(
      events,
      '$pageview',
      (event) => event.properties.page === '/',
    );
    assertSafeEvent(firstStandardView);
    expect(firstStandardView.properties.locale).toBe('zh');
    expect(firstStandardView.properties.$pathname).toBe('/');
    expect(typeof firstStandardView.properties.$host).toBe('string');
    const sessionId = firstStandardView.properties.$session_id;
    expect(typeof sessionId).toBe('string');
    expect(sessionId, 'PostHog $session_id must be a UUIDv7 for session aggregation').toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/u,
    );
    expect(firstView.properties.$session_id).toBe(sessionId);
    await page.waitForTimeout(300);
    expect(events.filter((event) => event.event === 'page_view')).toHaveLength(1);
    expect(events.filter((event) => event.event === '$pageview')).toHaveLength(1);

    await page.locator('#top a[data-analytics-event="hero_download_click"]').first().click();
    await expect(page).toHaveURL(/\/download\/$/u);
    const heroClick = await waitForEvent(events, 'hero_download_click');
    assertSafeEvent(heroClick);
    expect(heroClick.properties.placement).toBeUndefined();
    await waitForEvent(events, 'download_page_view');
    await waitForEvent(events, 'page_view', (event) => event.properties.page === '/download');
    const downloadStandardView = await waitForEvent(
      events,
      '$pageview',
      (event) => event.properties.page === '/download',
    );
    expect(downloadStandardView.properties.$pathname).toBe('/download');
    expect(downloadStandardView.properties.$session_id).toBe(sessionId);
    const recommended = await waitForEvent(events, 'platform_recommended');
    assertSafeEvent(recommended);
    await page.locator('[data-platform-tab="macos"]').click();
    const platformSelected = await waitForEvent(events, 'platform_selected');
    assertSafeEvent(platformSelected);
    expect(platformSelected.properties.platform).toBe('macos');
    expect(platformSelected.properties.availability_status).toBe(
      macosArtifact?.status ?? 'COMING_SOON',
    );
    expect(events.some((event) => event.event === 'download_click')).toBe(false);
    await page.waitForTimeout(300);
    expect(
      events.filter(
        (event) => event.event === 'page_view' && event.properties.page === '/download',
      ),
    ).toHaveLength(1);

    await page.locator('header nav a', { hasText: '文档' }).first().click();
    await expect(page).toHaveURL(/\/docs\/$/u);
    await waitForEvent(events, 'docs_view');
    await waitForEvent(events, 'page_view', (event) => event.properties.page === '/docs');
    const docsStandardView = await waitForEvent(
      events,
      '$pageview',
      (event) => event.properties.page === '/docs' && event.properties.locale === 'zh',
    );
    expect(docsStandardView.properties.$pathname).toBe('/docs');
    expect(docsStandardView.properties.$session_id).toBe(sessionId);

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
    const enDocsStandardView = await waitForEvent(
      events,
      '$pageview',
      (event) => event.properties.page === '/docs' && event.properties.locale === 'en',
    );
    expect(enDocsStandardView.properties.$pathname).toBe('/en/docs');
    expect(enDocsStandardView.properties.$session_id).toBe(sessionId);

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

    for (const event of events) {
      assertSafeEvent(event);
      expect(event.properties.$session_id).toBe(sessionId);
    }
    for (const expected of [
      'page_view',
      '$pageview',
      'hero_download_click',
      'download_page_view',
      'platform_recommended',
      'platform_selected',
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
    expect(
      await page.evaluate(() => sessionStorage.getItem('crane_analytics_session_id_v1')),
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
    await interceptBaidu(context);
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
    expect(
      await page.evaluate(() => sessionStorage.getItem('crane_analytics_session_id_v1')),
    ).toBeNull();
    expect(await page.locator('#crane-baidu-analytics').count()).toBe(0);
    expect(await readBaiduQueue(page)).toBeNull();
  });

  test('declining leaves no Baidu script, queue or request behind', async ({
    page,
    context,
    isMobile,
  }) => {
    test.skip(isMobile, 'Desktop consent flow');
    const baiduRequests = await interceptBaidu(context);
    await page.goto('/');
    await page.locator('[data-analytics-consent="denied"]').click();
    await page.waitForTimeout(400);
    expect(baiduRequests).toEqual([]);
    expect(await page.locator('#crane-baidu-analytics').count()).toBe(0);
    expect(await readBaiduQueue(page)).toBeNull();
  });

  test('a browser reload reports exactly one page_view per document, not one per hydration pass', async ({
    page,
    context,
    isMobile,
  }) => {
    test.skip(isMobile, 'Desktop consent flow');
    const events = await collectPosthog(context);
    await interceptBaidu(context);
    await page.goto('/');
    await page.locator('[data-analytics-consent="allowed"]').click();
    await waitForEvent(events, 'page_view', (event) => event.properties.page === '/');
    await waitForEvent(events, '$pageview', (event) => event.properties.page === '/');
    await page.waitForTimeout(300);
    expect(events.filter((event) => event.event === 'page_view')).toHaveLength(1);
    expect(events.filter((event) => event.event === '$pageview')).toHaveLength(1);

    await page.reload();
    await expect
      .poll(() => events.filter((event) => event.event === 'page_view').length, { timeout: 5000 })
      .toBe(2);
    await expect
      .poll(() => events.filter((event) => event.event === '$pageview').length, { timeout: 5000 })
      .toBe(2);
    await page.waitForTimeout(400);
    expect(
      events.filter((event) => event.event === 'page_view' && event.properties.page === '/'),
    ).toHaveLength(2);
    const standardViews = events.filter((event) => event.event === '$pageview');
    expect(standardViews).toHaveLength(2);
    expect(standardViews[0].properties.$session_id).toBe(standardViews[1].properties.$session_id);
  });

  test('back and forward each report one page_view per route change', async ({
    page,
    context,
    isMobile,
  }) => {
    test.skip(isMobile, 'Desktop consent flow');
    const events = await collectPosthog(context);
    await interceptBaidu(context);
    await page.goto('/');
    await page.locator('[data-analytics-consent="allowed"]').click();
    await waitForEvent(events, 'page_view', (event) => event.properties.page === '/');
    await page.locator('#top a[data-analytics-event="hero_download_click"]').first().click();
    await expect(page).toHaveURL(/\/download\/$/u);
    await waitForEvent(events, 'page_view', (event) => event.properties.page === '/download');

    await page.goBack();
    await expect(page).toHaveURL(/\/$/u);
    await expect
      .poll(
        () =>
          events.filter((event) => event.event === 'page_view' && event.properties.page === '/')
            .length,
        { timeout: 5000 },
      )
      .toBe(2);
    await expect
      .poll(
        () =>
          events.filter((event) => event.event === '$pageview' && event.properties.page === '/')
            .length,
        { timeout: 5000 },
      )
      .toBe(2);
    await page.waitForTimeout(300);
    expect(
      events.filter((event) => event.event === 'page_view' && event.properties.page === '/'),
    ).toHaveLength(2);

    await page.goForward();
    await expect(page).toHaveURL(/\/download\/$/u);
    await expect
      .poll(
        () =>
          events.filter(
            (event) => event.event === 'page_view' && event.properties.page === '/download',
          ).length,
        { timeout: 5000 },
      )
      .toBe(2);
    await expect
      .poll(
        () =>
          events.filter(
            (event) => event.event === '$pageview' && event.properties.page === '/download',
          ).length,
        { timeout: 5000 },
      )
      .toBe(2);
    await page.waitForTimeout(300);
    expect(
      events.filter(
        (event) => event.event === 'page_view' && event.properties.page === '/download',
      ),
    ).toHaveLength(2);
  });

  test('analytics delivery failure never blocks navigation', async ({
    page,
    context,
    isMobile,
  }) => {
    test.skip(isMobile, 'Desktop consent flow');
    test.skip(!ANALYTICS_EXPECTED, 'Requires a test PostHog public key at build time');
    await context.route('https://eu.i.posthog.com/**', (route) => route.abort('failed'));
    await interceptBaidu(context);
    await page.goto('/');
    await page.locator('[data-analytics-consent="allowed"]').click();
    await page.locator('#top a[data-analytics-event="hero_download_click"]').first().click();
    await expect(page).toHaveURL(/\/download\/$/u);
    await expect(page.locator('h1')).toContainText('让每一个 Agent，各司其职，协同交付。');
  });
});

test.describe('Baidu Analytics stays disabled', () => {
  // Product decision for this release: PostHog Cloud EU is the single enabled
  // website provider. The Baidu Analytics adapter is retained in the code base
  // but hard-disabled at runtime, so no consent flow may ever load hm.js.
  test('loads no hm.js, creates no _hmt queue and sends nothing across consent and navigation', async ({
    page,
    context,
    isMobile,
  }) => {
    test.skip(isMobile, 'Desktop consent flow');
    const baiduRequests = await interceptBaidu(context);

    await page.goto('/');
    expect(await readBaiduQueue(page)).toBeNull();
    expect(await page.locator('#crane-baidu-analytics').count()).toBe(0);

    await page.locator('[data-analytics-consent="allowed"]').click();
    await expect(page.locator('[data-analytics-consent-banner]')).toHaveCount(0);
    await page.waitForTimeout(300);

    // Client-side navigation, back/forward and a reload must not wake it up.
    await page.locator('#top a[data-analytics-event="hero_download_click"]').first().click();
    await expect(page).toHaveURL(/\/download\/$/u);
    await page.goBack();
    await expect(page).toHaveURL(/\/$/u);
    await page.reload();
    await page.waitForTimeout(400);

    expect(baiduRequests).toEqual([]);
    expect(await page.locator('#crane-baidu-analytics').count()).toBe(0);
    expect(await readBaiduQueue(page)).toBeNull();
  });
});
