import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const fixture = JSON.parse(
  readFileSync(join(process.cwd(), 'tests/fixtures/manifest-available.json'), 'utf8'),
) as {
  releaseRepository: string;
  artifacts: Array<{
    platform: string;
    status: string;
    fileName: string | null;
    fileSize: number | null;
    sha256: string | null;
    downloadUrl: string | null;
  }>;
};

const windows = fixture.artifacts.find((a) => a.platform === 'windows');
const macos = fixture.artifacts.find((a) => a.platform === 'macos');

test.skip(
  process.env.CRANE_AVAILABLE_FIXTURE !== '1',
  'Requires a build with CRANE_TEST_MANIFEST=tests/fixtures/manifest-available.json',
);

test.describe('Download page · AVAILABLE state via isolated mock manifest', () => {
  test.beforeEach(async ({ context }) => {
    await context.addInitScript(() => {
      Object.defineProperty(navigator, 'platform', { get: () => 'Win32', configurable: true });
      Object.defineProperty(navigator, 'userAgent', {
        get: () =>
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        configurable: true,
      });
      Object.defineProperty(navigator, 'userAgentData', {
        get: () => ({ platform: 'Windows', architecture: 'x86' }),
        configurable: true,
      });
    });
  });

  test('renders the real GitHub Release asset link, metadata and collapsible SHA-256', async ({
    page,
  }) => {
    await page.goto('/download/');
    const panel = page.locator('[data-availability-status]');
    await expect(panel).toHaveAttribute('data-availability-status', 'AVAILABLE');
    await expect(panel).toHaveAttribute('data-active-platform', 'windows');

    const link = page.getByRole('link', { name: '下载 Windows x64 安装包' });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', windows?.downloadUrl as string);
    await expect(link).toHaveAttribute('data-analytics-event', 'download_click');
    await expect(link).toHaveAttribute('data-platform', 'windows');
    await expect(link).toHaveAttribute('data-artifact', windows?.fileName as string);
    expect(windows?.downloadUrl).toContain(
      `https://github.com/${fixture.releaseRepository}/releases/download/v`,
    );

    await expect(page.locator('#verify')).toHaveCount(1);
    await page.locator('#verify summary').click();
    await expect(page.locator('#verify')).toContainText(windows?.sha256 as string);
    await expect(page.locator('#verify')).toContainText('Get-FileHash');
  });

  test('keeps non-AVAILABLE macOS gated even when Windows is AVAILABLE', async ({ page }) => {
    await page.goto('/download/');
    await page.locator('[data-platform-tab="macos"]').click();
    await expect(page.locator('[data-availability-status]')).toHaveAttribute(
      'data-availability-status',
      macos?.status as string,
    );
    expect(await page.locator('a[href$=".dmg"]').count()).toBe(0);
    await expect(page.locator('[data-analytics-event="download_click"]')).toHaveCount(0);
  });
});
