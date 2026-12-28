import { expect, test, type Browser, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const manifest = JSON.parse(
  readFileSync(join(process.cwd(), 'src/content/release-manifest.json'), 'utf8'),
) as {
  artifacts: Array<{
    platform: string;
    architecture: string;
    status: string;
    downloadUrl: string | null;
  }>;
};
const windowsArtifact = manifest.artifacts.find(
  (a) => a.platform === 'windows' && a.architecture === 'x64',
);
const macosArtifact = manifest.artifacts.find(
  (a) => a.platform === 'macos' && a.architecture === 'arm64',
);
const linuxArtifacts = manifest.artifacts.filter(
  (a) => a.platform === 'linux' && a.architecture === 'x64',
);
const windowsAvailable = windowsArtifact?.status === 'AVAILABLE';
const macosAvailable = macosArtifact?.status === 'AVAILABLE';
const linuxAvailable = linuxArtifacts.some((a) => a.status === 'AVAILABLE' && a.downloadUrl);
const linuxStatus = linuxAvailable ? 'AVAILABLE' : (linuxArtifacts[0]?.status ?? 'UNSUPPORTED');

const WINDOWS_HEADLINES: Record<string, string> = {
  AVAILABLE: '版本已发布，可直接下载安装。',
  BUILD_COMPLETE_PENDING_RELEASE: 'Windows 版已完成构建，正式下载入口即将开放。',
  COMING_SOON: 'Windows 桌面版正在准备正式发布，当前暂不提供下载入口。',
  BLOCKED: '当前版本暂不可下载，请稍后回到本页查看最新发布状态。',
  UNSUPPORTED: '请选择你的操作系统，查看对应的版本与下载状态。',
};
const MACOS_HEADLINES: Record<string, string> = {
  AVAILABLE: '版本已发布，可直接下载安装。',
  BUILD_COMPLETE_PENDING_RELEASE: 'macOS 版已完成构建，正式下载入口即将开放。',
  COMING_SOON:
    'macOS ARM64 版本正在准备正式发布，当前暂不提供下载入口。发布完成后本页会自动开放下载。',
  BLOCKED: '当前版本暂不可下载，请稍后回到本页查看最新发布状态。',
  UNSUPPORTED: '请选择你的操作系统，查看对应的版本与下载状态。',
};
const LINUX_HEADLINES: Record<string, string> = {
  AVAILABLE: '版本已发布，可直接下载安装。',
  BUILD_COMPLETE_PENDING_RELEASE: 'Linux 版已完成构建，正式下载入口即将开放。',
  COMING_SOON: 'Linux x64 版本正在准备正式发布，当前暂不提供下载入口。',
  BLOCKED: '当前版本暂不可下载，请稍后回到本页查看最新发布状态。',
  UNSUPPORTED: '当前架构暂不提供 Linux 版本。你可以切换到 Windows 或 macOS 查看对应版本状态。',
};

type Profile = {
  platform: string;
  userAgent: string;
  uaDataPlatform?: string;
  architecture?: string;
};

const WINDOWS: Profile = {
  platform: 'Win32',
  userAgent:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  uaDataPlatform: 'Windows',
  architecture: 'x86',
};

const MACOS: Profile = {
  platform: 'MacIntel',
  userAgent:
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15',
  uaDataPlatform: 'macOS',
};

const LINUX: Profile = {
  platform: 'Linux x86_64',
  userAgent:
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  uaDataPlatform: 'Linux',
  architecture: 'x86',
};

const IOS: Profile = {
  platform: 'iPhone',
  userAgent:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
  uaDataPlatform: 'iOS',
};

const ANDROID: Profile = {
  platform: 'Linux armv8l',
  userAgent:
    'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
};

const UNKNOWN: Profile = {
  platform: '',
  userAgent: 'curl/8.0',
};

async function openWithProfile(
  browser: Browser,
  path: string,
  profile: Profile,
  viewport: { width: number; height: number } = { width: 1440, height: 900 },
): Promise<{ context: Awaited<ReturnType<Browser['newContext']>>; page: Page }> {
  const context = await browser.newContext({ viewport });
  await context.addInitScript((p: Profile) => {
    Object.defineProperty(navigator, 'platform', { get: () => p.platform, configurable: true });
    Object.defineProperty(navigator, 'userAgent', { get: () => p.userAgent, configurable: true });
    Object.defineProperty(navigator, 'userAgentData', {
      get: () =>
        p.uaDataPlatform ? { platform: p.uaDataPlatform, architecture: p.architecture } : undefined,
      configurable: true,
    });
  }, profile);
  const page = await context.newPage();
  await page.goto(path);
  return { context, page };
}

test.describe('Download page · platform detection and status gating', () => {
  test('Windows visitors get an automatic Windows x64 recommendation', async ({ browser }) => {
    const { context, page } = await openWithProfile(browser, '/download/', WINDOWS);
    try {
      const panel = page.locator('[data-availability-status]');
      await expect(panel).toHaveAttribute('data-active-platform', 'windows');
      await expect(panel).toHaveAttribute('data-availability-status', windowsArtifact?.status);
      await expect(
        page.getByText(WINDOWS_HEADLINES[windowsArtifact?.status ?? 'UNSUPPORTED']),
      ).toBeVisible();
      await expect(page.locator('[data-platform-tab="windows"]')).toContainText('当前设备');
      await expect(page.locator('[data-analytics-event="download_click"]')).toHaveCount(
        windowsAvailable ? 1 : 0,
      );
      if (windowsAvailable) {
        await expect(page.locator('[data-analytics-event="download_click"]')).toHaveAttribute(
          'href',
          windowsArtifact?.downloadUrl as string,
        );
      } else {
        expect(await page.locator('a[href$=".exe"]').count()).toBe(0);
      }
    } finally {
      await context.close();
    }
  });

  test('macOS visitors get an automatic macOS recommendation with no fake link', async ({
    browser,
  }) => {
    const { context, page } = await openWithProfile(browser, '/download/', MACOS);
    try {
      const panel = page.locator('[data-availability-status]');
      await expect(panel).toHaveAttribute('data-active-platform', 'macos');
      await expect(panel).toHaveAttribute('data-availability-status', macosArtifact?.status);
      await expect(
        page.getByText(MACOS_HEADLINES[macosArtifact?.status ?? 'UNSUPPORTED']),
      ).toBeVisible();
      expect(await page.locator('a[href$=".dmg"]').count()).toBe(macosAvailable ? 1 : 0);
      await expect(page.locator('[data-analytics-event="download_click"]')).toHaveCount(
        macosAvailable ? 1 : 0,
      );
    } finally {
      await context.close();
    }
  });

  test('Linux visitors get a Linux recommendation with AppImage and DEB links', async ({
    browser,
  }) => {
    const { context, page } = await openWithProfile(browser, '/download/', LINUX);
    try {
      const panel = page.locator('[data-availability-status]');
      await expect(panel).toHaveAttribute('data-active-platform', 'linux');
      await expect(panel).toHaveAttribute('data-availability-status', linuxStatus);
      await expect(
        page.getByText(LINUX_HEADLINES[linuxStatus] ?? LINUX_HEADLINES.UNSUPPORTED),
      ).toBeVisible();
      if (linuxAvailable) {
        const downloadable = linuxArtifacts.filter(
          (a) => a.status === 'AVAILABLE' && a.downloadUrl,
        );
        await expect(page.locator('[data-analytics-event="download_click"]')).toHaveCount(
          downloadable.length,
        );
        expect(await page.locator('a[href$=".AppImage"]').count()).toBeGreaterThan(0);
        expect(await page.locator('a[href$=".deb"]').count()).toBeGreaterThan(0);
      } else {
        expect(await page.locator('a[href$=".AppImage"]').count()).toBe(0);
        expect(await page.locator('a[href$=".deb"]').count()).toBe(0);
      }
      await page.locator('[data-platform-tab="windows"]').click();
      await expect(panel).toHaveAttribute('data-active-platform', 'windows');
    } finally {
      await context.close();
    }
  });

  for (const [name, profile] of [
    ['iOS', IOS],
    ['Android', ANDROID],
  ] as const) {
    test(`${name} visitors see the desktop-only notice`, async ({ browser }) => {
      const { context, page } = await openWithProfile(browser, '/download/', profile);
      try {
        await expect(
          page.getByText('Crane 是桌面应用，请在电脑上使用浏览器访问并下载。'),
        ).toBeVisible();
        await expect(page.locator('[data-platform-tab="windows"]')).toBeVisible();
      } finally {
        await context.close();
      }
    });
  }

  test('Unknown platforms show an explicit platform selection prompt', async ({ browser }) => {
    const { context, page } = await openWithProfile(browser, '/download/', UNKNOWN);
    try {
      await expect(page.getByText('请选择你的操作系统，查看对应的版本与下载状态。')).toBeVisible();
      await expect(page.locator('[data-platform-tab="windows"]')).toBeVisible();
      await expect(page.locator('[data-platform-tab="macos"]')).toBeVisible();
      await expect(page.locator('[data-platform-tab="linux"]')).toBeVisible();
    } finally {
      await context.close();
    }
  });

  test('Manual selection takes priority over auto-detection and survives rerenders', async ({
    browser,
  }) => {
    const { context, page } = await openWithProfile(browser, '/download/', WINDOWS);
    try {
      const panel = page.locator('[data-availability-status]');
      await expect(panel).toHaveAttribute('data-active-platform', 'windows');
      await page.locator('[data-platform-tab="macos"]').click();
      await expect(panel).toHaveAttribute('data-active-platform', 'macos');
      await expect(panel).toHaveAttribute('data-availability-status', macosArtifact?.status);

      // Consent change triggers a site-wide React rerender; manual choice must stick.
      await page.locator('[data-analytics-consent="denied"]').click();
      await expect(page.locator('[data-analytics-consent-banner]')).toHaveCount(0);
      await expect(panel).toHaveAttribute('data-active-platform', 'macos');

      await page.locator('[data-platform-tab="linux"]').click();
      await expect(panel).toHaveAttribute('data-active-platform', 'linux');
      await expect(panel).toHaveAttribute('data-availability-status', linuxStatus);
    } finally {
      await context.close();
    }
  });

  test('Windows ARM64 visitors see a compatibility notice instead of a silent x64 recommendation', async ({
    browser,
  }) => {
    const { context, page } = await openWithProfile(browser, '/download/', {
      ...WINDOWS,
      architecture: 'arm',
    });
    try {
      await expect(
        page.getByText(
          '检测到你的设备为 ARM64，当前 Windows 版仅提供 x64 安装包，请确认兼容性后再安装。',
        ),
      ).toBeVisible();
    } finally {
      await context.close();
    }
  });

  test('Both locales render consistent download content, install guide and FAQ', async ({
    page,
  }) => {
    await page.goto('/download/');
    await expect(page.locator('h1')).toContainText('让每一个 Agent，各司其职，协同交付。');
    await page.locator('[data-platform-tab="windows"]').click();
    await expect(page.locator('#install-title')).toBeVisible();
    await expect(page.locator('#release-notes-title')).toBeVisible();
    await expect(page.locator('#faq-title')).toBeVisible();
    await expect(page.locator('#faq details')).toHaveCount(13);
    await expect(page.locator('#faq details').first().locator('summary')).toBeVisible();
    await expect(page.locator('#verify')).toHaveCount(windowsAvailable ? 1 : 0);

    await page.goto('/en/download/');
    await expect(page.locator('h1')).toContainText('Put your agents to work as one.');
    await page.locator('[data-platform-tab="windows"]').click();
    await expect(page.locator('#install-title')).toContainText('Install on Windows');
    await expect(page.locator('#faq-title')).toContainText('Frequently asked questions');
    await expect(page.locator('#faq details')).toHaveCount(13);
  });

  test('Consent stays off by default and no download_click event is sent before consent', async ({
    page,
  }) => {
    await page.goto('/download/');
    await page.locator('[data-platform-tab="windows"]').click();
    await expect(page.locator('[data-analytics-consent-banner]')).toBeVisible();
    await expect(page.locator('[data-analytics-event="download_click"]')).toHaveCount(
      windowsAvailable ? 1 : 0,
    );
    await page.locator('[data-analytics-consent="allowed"]').click();
    await expect(page.locator('[data-analytics-consent-banner]')).toHaveCount(0);
  });

  test('mobile keeps a visible current-device indicator and accessible label', async ({
    browser,
  }) => {
    const { context, page } = await openWithProfile(browser, '/download/', WINDOWS, {
      width: 390,
      height: 844,
    });
    try {
      const tab = page.locator('[data-platform-tab="windows"]');
      await expect(page.locator('[data-availability-status]')).toHaveAttribute(
        'data-active-platform',
        'windows',
      );
      await expect(tab).toHaveAttribute('aria-label', /当前设备/);
      await expect(tab.locator('[data-current-device="true"]')).toBeVisible();
    } finally {
      await context.close();
    }
  });
});
