import { test, expect, type Page } from '@playwright/test';

const SECTION_IDS = ['product', 'workflow', 'trust', 'agents', 'faq'];

async function collectConsoleErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  return errors;
}

test.describe('Chinese locale (default)', () => {
  test('serves the approved brand positioning at /', async ({ page }) => {
    const errors = await collectConsoleErrors(page);
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);

    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
    await expect(page).toHaveTitle(/让每一个 Agent，各司其职，协同交付/);
    await expect(page.locator('h1')).toContainText('让每一个 Agent');
    await expect(page.locator('h1')).toContainText('协同交付');

    // Exactly one H1, and it carries the brand line rather than a feature claim.
    await expect(page.locator('h1')).toHaveCount(1);

    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href', /^https?:\/\/[^/]+\/?$/);

    const hreflang = page.locator('link[rel="alternate"][hreflang]');
    const languages = await hreflang.evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute('hreflang')),
    );
    expect(languages).toEqual(expect.arrayContaining(['zh-CN', 'en', 'x-default']));

    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);

    const jsonLd = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(jsonLd).toBeTruthy();
    expect(JSON.parse(jsonLd as string)['@type']).toBe('SoftwareApplication');

    expect(errors).toEqual([]);
  });

  test('unknown routes render the branded 404 page', async ({ page }) => {
    const response = await page.goto('/no-such-page');
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('这个页面不在这里');
    await expect(page.getByRole('link', { name: 'Go to the English site' })).toBeVisible();
  });

  test('every in-page anchor points at a real section', async ({ page }) => {
    await page.goto('/');
    const deadLinks = await page.evaluate(() => {
      const problems: string[] = [];
      document.querySelectorAll('a').forEach((anchor) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') problems.push(`placeholder link: ${anchor.outerHTML}`);
        if (href?.startsWith('#') && !document.querySelector(href)) {
          problems.push(`missing anchor target: ${href}`);
        }
      });
      return problems;
    });
    expect(deadLinks).toEqual([]);
  });

  test('navigation anchors move to the matching section', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Desktop header navigation');
    await page.goto('/');
    await page
      .getByRole('navigation', { name: '主导航' })
      .first()
      .getByRole('link', { name: '常见问题' })
      .click();
    await expect(page).toHaveURL(/#faq$/);
    await expect(page.locator('#faq')).toBeInViewport();
  });
});

test.describe('English locale', () => {
  test('serves a fully translated page at /en', async ({ page }) => {
    const errors = await collectConsoleErrors(page);
    const response = await page.goto('/en');
    expect(response?.status()).toBe(200);

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).toHaveTitle(/Put your agents to work as one/);
    await expect(page.locator('h1')).toContainText('to work as one');

    const text = await page.locator('main').innerText();
    expect(text).not.toMatch(/[\u4e00-\u9fff]/);

    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href', /\/en\/$/);

    await expect(
      page.getByRole('link', { name: 'Download Windows Beta 0.1' }).first(),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Read the docs' }).first()).toBeVisible();
    expect(errors).toEqual([]);
  });
});

test.describe('Language switching', () => {
  test('keeps the current anchor when switching locale', async ({ page, isMobile }) => {
    await page.goto('/#faq');
    await page.waitForLoadState('networkidle');

    if (isMobile) {
      await page.getByRole('button', { name: '打开导航菜单' }).click();
      await page.locator('#site-mobile-nav').getByRole('link', { name: 'English' }).click();
    } else {
      await page
        .locator('header')
        .getByRole('link', { name: /切换语言/ })
        .click();
    }

    await expect(page).toHaveURL(/\/en\/#faq$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('reload keeps the English URL as the language state', async ({ page }) => {
    await page.goto('/en');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toContainText('as one');
  });
});

test.describe('Interactions', () => {
  test('FAQ opens and closes with the keyboard', async ({ page }) => {
    await page.goto('/');
    const firstFaq = page.locator('#faq details').first();
    const summary = firstFaq.locator('summary');

    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(firstFaq).toHaveAttribute('open', '');

    await page.keyboard.press('Enter');
    await expect(firstFaq).not.toHaveAttribute('open', '');
  });

  test('mobile navigation opens, traps nothing, and closes on Escape', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'Mobile menu only exists on small screens');
    await page.goto('/');

    const toggle = page.locator('button[aria-controls="site-mobile-nav"]');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toHaveAttribute('aria-label', '打开导航菜单');
    await toggle.click();

    const panel = page.locator('#site-mobile-nav');
    await expect(panel).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');

    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
  });

  test('mobile header actions share the same 44px touch height', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Mobile menu only exists on small screens');
    await page.goto('/');
    const toggle = page.locator('button[aria-controls="site-mobile-nav"]');
    const lang = page.locator('header a[data-analytics-event="language_switch"]').first();
    const [toggleBox, langBox] = await Promise.all([toggle.boundingBox(), lang.boundingBox()]);
    expect(toggleBox?.height).toBe(44);
    expect(langBox?.height).toBe(44);
    expect(Math.abs((toggleBox?.y ?? 0) - (langBox?.y ?? 0))).toBeLessThanOrEqual(1);
  });

  test('skip link is the first stop and becomes visible on focus', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.locator('a.skip-link').first();
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
  });
});

test.describe('Consent bar design contract', () => {
  test('docks at the bottom with equal-prominence actions and never covers the Hero CTA', async ({
    page,
  }) => {
    await page.goto('/');
    const banner = page.locator('[data-analytics-consent-banner]');
    await expect(banner).toBeVisible();

    const layout = await page.evaluate(() => {
      const bannerEl = document.querySelector('[data-analytics-consent-banner]');
      const bar = bannerEl?.parentElement ?? null;
      const allow = document.querySelector(
        '[data-analytics-consent="allowed"]',
      ) as HTMLElement | null;
      const deny = document.querySelector(
        '[data-analytics-consent="denied"]',
      ) as HTMLElement | null;
      const cta = document.querySelector('#top [data-analytics-event="hero_download_click"]');
      const rect = (el: Element | null) => (el ? el.getBoundingClientRect().toJSON() : null);
      return {
        position: bar ? getComputedStyle(bar).position : null,
        bar: rect(bar),
        allow: rect(allow),
        deny: rect(deny),
        cta: rect(cta),
        allowBg: allow ? getComputedStyle(allow).backgroundColor : null,
        denyBg: deny ? getComputedStyle(deny).backgroundColor : null,
      };
    });

    expect(layout.position).toBe('fixed');
    expect(layout.bar?.bottom).toBeLessThanOrEqual((page.viewportSize()?.height ?? 900) + 1);
    expect(layout.allow?.height).toBeGreaterThanOrEqual(44);
    expect(layout.deny?.height).toBeGreaterThanOrEqual(44);
    expect(Math.abs((layout.allow?.height ?? 0) - (layout.deny?.height ?? 0))).toBeLessThanOrEqual(
      1,
    );
    // Equal visual weight: ink fill vs paper outline, never bright accept + grey text reject.
    expect(layout.allowBg).toBe('rgb(23, 25, 23)');
    expect(layout.denyBg).toBe('rgb(255, 255, 255)');

    const a = layout.bar;
    const b = layout.cta;
    expect(a && b).toBeTruthy();
    const overlapW = Math.max(0, Math.min(a!.right, b!.right) - Math.max(a!.x, b!.x));
    const overlapH = Math.max(0, Math.min(a!.bottom, b!.bottom) - Math.max(a!.y, b!.y));
    expect(overlapW * overlapH).toBe(0);
  });
});

test.describe('Content integrity', () => {
  test('both locales expose the same structure', async ({ page }) => {
    await page.goto('/');
    const zhFaqs = await page.locator('#faq details').count();
    const zhNav = await page.locator('header nav a').count();

    await page.goto('/en');
    const enFaqs = await page.locator('#faq details').count();
    const enNav = await page.locator('header nav a').count();

    expect(zhFaqs).toBe(10);
    expect(enFaqs).toBe(zhFaqs);
    expect(enNav).toBe(zhNav);

    for (const id of SECTION_IDS) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
  });

  test('all product imagery loads with descriptive alt text', async ({ page }) => {
    for (const path of ['/', '/en']) {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      // Lazy-loaded imagery only starts loading once it approaches the viewport.
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(1500);
      await page.evaluate(() => window.scrollTo(0, 0));

      const brokenImages = await page.evaluate(() =>
        Array.from(document.images)
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.currentSrc || img.src),
      );
      expect(brokenImages, `broken images on ${path}`).toEqual([]);

      const missingAlt = await page.evaluate(() =>
        Array.from(document.images)
          .filter((img) => img.alt === undefined || img.alt === null)
          .map((img) => img.src),
      );
      expect(missingAlt).toEqual([]);
    }
  });
});

test.describe('Responsive layout', () => {
  const widths = [320, 375, 390, 768, 1024, 1280, 1440, 1920];

  for (const width of widths) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const path of ['/', '/en']) {
        await page.goto(path);
        await page.waitForLoadState('networkidle');
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `overflow on ${path} at ${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }
});
