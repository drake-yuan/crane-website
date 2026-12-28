import { expect, test } from '@playwright/test';

test.skip(
  process.env.CRANE_BLOCKED_FIXTURE !== '1',
  'Requires a build with CRANE_TEST_MANIFEST=tests/fixtures/manifest-blocked.json',
);

test.describe('Download page · BLOCKED state via isolated mock manifest', () => {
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

  test('shows the blocked notice with no download link or verification hash', async ({ page }) => {
    await page.goto('/download/');
    const panel = page.locator('[data-availability-status]');
    await expect(panel).toHaveAttribute('data-availability-status', 'BLOCKED');
    await expect(page.locator('[data-availability-text]')).toContainText(
      '当前版本暂不可下载，请稍后回到本页查看最新发布状态。',
    );
    expect(await page.locator('a[href$=".exe"]').count()).toBe(0);
    expect(await page.locator('a[href$=".dmg"]').count()).toBe(0);
    await expect(page.locator('[data-analytics-event="download_click"]')).toHaveCount(0);
    await expect(page.locator('#verify')).toHaveCount(0);
  });

  test('shows the English blocked notice as well', async ({ page }) => {
    await page.goto('/en/download/');
    await expect(page.locator('[data-availability-status]')).toHaveAttribute(
      'data-availability-status',
      'BLOCKED',
    );
    await expect(page.locator('[data-availability-text]')).toContainText(
      'Downloads are temporarily unavailable. Check back here for the latest release status.',
    );
    await expect(page.locator('[data-analytics-event="download_click"]')).toHaveCount(0);
  });
});
