#!/usr/bin/env node
/**
 * Production-layout verification of the exported site in a real browser.
 *
 * Defaults to the GitHub Pages project-site layout (`out/` served under
 * `/crane-website`). Set `VERIFY_BASE_PATH=` (empty) to verify a root-served
 * build such as the Netlify target (`npm run build:netlify`).
 *
 * Requires a production build of the matching target. Uses the local
 * Chrome/Chromium binary (CHROMIUM_PATH or the Windows default) and does not
 * add any dependencies.
 */
import { spawn } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from '@playwright/test';

const port = Number(process.env.PORT ?? 3210);
/** Sub-path the bundle was built for; `''` means the site lives at the domain root. */
const basePath = process.env.VERIFY_BASE_PATH ?? '/crane-website';
/** Sub-paths of the other targets — a link carrying one of them is a leak from another build. */
const targetTable = JSON.parse(
  readFileSync(new URL('../src/config/deploy-targets.json', import.meta.url), 'utf8'),
);
const foreignBasePaths = Object.values(targetTable.targets)
  .map((target) => target.basePath)
  .filter((candidate) => candidate && candidate !== basePath);
const origin = `http://127.0.0.1:${port}`;
const baseUrl = `${origin}${basePath}`;
const chromePath =
  process.env.CHROMIUM_PATH ??
  (process.platform === 'win32'
    ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    : undefined);

const routes = [
  { path: '/', lang: 'zh-CN', heading: 'Crane' },
  { path: '/en/', lang: 'en', heading: 'Crane' },
  { path: '/download/', lang: 'zh-CN' },
  { path: '/en/download/', lang: 'en' },
  { path: '/docs/', lang: 'zh-CN' },
  { path: '/en/docs/', lang: 'en' },
  { path: '/feedback/', lang: 'zh-CN' },
  { path: '/en/feedback/', lang: 'en' },
  { path: '/privacy/', lang: 'zh-CN' },
  { path: '/en/privacy/', lang: 'en' },
];
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

const server = spawn(process.execPath, ['scripts/serve-out.mjs'], {
  cwd: process.cwd(),
  env: { ...process.env, PORT: String(port), BASE_PATH: basePath },
  stdio: ['ignore', 'pipe', 'pipe'],
});

async function waitForServer() {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch(`${baseUrl}/`);
      if (response.ok) return;
    } catch {
      /* not ready yet */
    }
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 200));
  }
  throw new Error('preview server did not start');
}

const errors = [];
const pages = [];
const analyticsRequestsSeen = [];

try {
  await waitForServer();
  const browser = await chromium.launch({
    executablePath: chromePath && existsSync(chromePath) ? chromePath : undefined,
    headless: true,
  });
  const allInternalHrefs = new Set();

  for (const viewport of viewports) {
    for (const route of routes) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        locale: route.lang,
      });
      const page = await context.newPage();
      const consoleErrors = [];
      const pageErrors = [];
      const failedRequests = [];
      const analyticsRequests = [];
      page.on('console', (message) => {
        if (message.type() === 'error') consoleErrors.push(message.text());
      });
      page.on('pageerror', (error) => pageErrors.push(String(error)));
      page.on('requestfailed', (request) => failedRequests.push(request.url()));
      page.on('request', (request) => {
        const url = request.url();
        if (/posthog\.com|hm\.baidu\.com/iu.test(url)) analyticsRequests.push(url);
      });

      const response = await page.goto(`${baseUrl}${route.path}`, { waitUntil: 'networkidle' });
      // Scroll through the page so lazy-loaded images are requested before checking.
      // A lazy <img> can report complete=true with naturalWidth=0 before its
      // request starts, so give each viewport step time to trigger loading.
      await page.evaluate(async () => {
        for (let y = 0; y <= document.body.scrollHeight; y += 500) {
          window.scrollTo(0, y);
          await new Promise((resolveDelay) => setTimeout(resolveDelay, 150));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(800);
      // Lazy images may still be in flight on a loaded machine; wait for them to
      // settle (or time out) before deciding that one is broken.
      await page
        .waitForFunction(() => [...document.images].every((image) => image.complete), undefined, {
          timeout: 10_000,
        })
        .catch(() => {});
      const status = response?.status() ?? 0;
      const snapshot = await page.evaluate(() => {
        const images = [...document.images].map((image) => ({
          src: image.currentSrc || image.src,
          complete: image.complete,
          naturalWidth: image.naturalWidth,
        }));
        const links = [...document.querySelectorAll('a[href]')].map((anchor) =>
          anchor.getAttribute('href'),
        );
        return {
          title: document.title,
          lang: document.documentElement.lang,
          h1Count: document.querySelectorAll('h1').length,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          images,
          links,
          bodyTextLength: document.body.innerText.trim().length,
        };
      });
      if (status !== 200) errors.push(`${viewport.name} ${route.path}: HTTP ${status}`);
      if (route.lang && snapshot.lang !== route.lang)
        errors.push(`${viewport.name} ${route.path}: lang ${snapshot.lang} != ${route.lang}`);
      if (snapshot.h1Count !== 1)
        errors.push(`${viewport.name} ${route.path}: H1 count ${snapshot.h1Count}`);
      if (snapshot.overflow > 1)
        errors.push(`${viewport.name} ${route.path}: horizontal overflow ${snapshot.overflow}px`);
      if (snapshot.bodyTextLength < 100)
        errors.push(`${viewport.name} ${route.path}: unexpectedly little content`);
      for (const image of snapshot.images) {
        if (!image.complete || image.naturalWidth === 0)
          errors.push(`${viewport.name} ${route.path}: broken image ${image.src}`);
      }
      for (const href of snapshot.links) {
        if (!href) continue;
        if (href.startsWith('#') || /^https?:\/\//u.test(href) || href.startsWith('mailto:'))
          continue;
        if (!href.startsWith('/')) continue;
        if (basePath) {
          if (href === basePath || href.startsWith(`${basePath}/`)) allInternalHrefs.add(href);
          else errors.push(`${viewport.name} ${route.path}: link outside ${basePath}: ${href}`);
        } else if (
          foreignBasePaths.some((prefix) => href === prefix || href.startsWith(`${prefix}/`))
        ) {
          errors.push(
            `${viewport.name} ${route.path}: link leaks another target's base path: ${href}`,
          );
        } else {
          allInternalHrefs.add(href);
        }
      }
      if (consoleErrors.length > 0)
        errors.push(`${viewport.name} ${route.path}: console errors ${consoleErrors.join(' | ')}`);
      if (pageErrors.length > 0)
        errors.push(`${viewport.name} ${route.path}: page errors ${pageErrors.join(' | ')}`);
      if (failedRequests.length > 0)
        errors.push(
          `${viewport.name} ${route.path}: failed requests ${failedRequests.join(' | ')}`,
        );
      if (analyticsRequests.length > 0) {
        analyticsRequestsSeen.push(...analyticsRequests);
        errors.push(
          `${viewport.name} ${route.path}: unexpected analytics request (no key configured) ${analyticsRequests.join(' | ')}`,
        );
      }
      pages.push({
        viewport: viewport.name,
        route: route.path,
        status,
        title: snapshot.title,
        lang: snapshot.lang,
        h1Count: snapshot.h1Count,
        images: snapshot.images.length,
        overflow: snapshot.overflow,
      });
      await context.close();
    }
  }

  // Route-specific assertions on a desktop page.
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  const heroHrefs = await page.evaluate(() =>
    [...document.querySelectorAll('a[href]')].map((anchor) => anchor.getAttribute('href')),
  );
  if (!heroHrefs.includes(`${basePath}/download/`))
    errors.push(`home: missing Windows download CTA target ${basePath}/download/`);
  if (!heroHrefs.includes(`${basePath}/docs/`))
    errors.push(`home: missing docs CTA target ${basePath}/docs/`);

  await page.goto(`${baseUrl}/download/`, { waitUntil: 'networkidle' });
  // The page auto-selects the visitor's OS; click the Windows tab so the
  // assertions below do not depend on the runner's platform (Linux in CI).
  await page.locator('[data-platform-tab="windows"]').click();
  await page.waitForTimeout(100);
  const downloadInfo = await page.evaluate(() => ({
    anchors: [...document.querySelectorAll('a[href]')].map(
      (anchor) => anchor.getAttribute('href') ?? '',
    ),
    executableAnchors: [...document.querySelectorAll('a[href]')]
      .map((anchor) => anchor.getAttribute('href') ?? '')
      .filter((href) => /\.(exe|dmg|zip|msi|appimage|deb)(\?|$)/iu.test(href)),
    text: document.body.innerText,
    verifyText: document.querySelector('#verify')?.textContent ?? '',
  }));
  const productionManifest = JSON.parse(
    readFileSync(new URL('../src/content/release-manifest.json', import.meta.url), 'utf8'),
  );
  const windowsArtifact = productionManifest.artifacts.find(
    (artifact) => artifact.platform === 'windows',
  );
  const windowsAvailable = windowsArtifact?.status === 'AVAILABLE';
  const expectedWindowsCopy = windowsAvailable
    ? windowsArtifact.fileName
    : windowsArtifact?.status === 'BLOCKED'
      ? '当前版本暂不可下载，请稍后回到本页查看最新发布状态。'
      : 'Windows 版已完成构建，正式下载入口即将开放。';
  const windowsSigned = windowsAvailable && windowsArtifact.signatureStatus === 'signed';
  const requiredCopy = [
    productionManifest.version,
    '让每一个 Agent，各司其职，协同交付。',
    windowsSigned
      ? '当前 Windows 安装包已使用发布者代码签名'
      : '当前 Windows 安装包未使用 Windows 发布者代码签名',
    expectedWindowsCopy,
    '常见问题',
  ];
  for (const required of requiredCopy) {
    if (!downloadInfo.text.includes(required))
      errors.push(`download page missing required string: ${required}`);
  }
  if (windowsAvailable) {
    // The hash lives inside a collapsed <details>; innerText excludes hidden text.
    if (!downloadInfo.verifyText.includes(windowsArtifact.sha256))
      errors.push('AVAILABLE download page missing SHA-256 in the verification section');

    // Every AVAILABLE artifact must be reachable from the rendered page: the
    // visitor switches platform tabs client-side, so check each tab's links.
    for (const artifact of productionManifest.artifacts) {
      if (artifact.status !== 'AVAILABLE') continue;
      const platformTab =
        artifact.platform === 'linux'
          ? 'linux'
          : artifact.platform === 'macos'
            ? 'macos'
            : 'windows';
      await page.locator(`[data-platform-tab="${platformTab}"]`).click();
      const tabAnchors = await page.evaluate(() =>
        [...document.querySelectorAll('a[href]')].map(
          (anchor) => anchor.getAttribute('href') ?? '',
        ),
      );
      if (!tabAnchors.includes(artifact.downloadUrl))
        errors.push(`${artifact.platform} tab missing download link ${artifact.downloadUrl}`);
      const tabVerify = await page.evaluate(
        () => document.querySelector('#verify')?.textContent ?? '',
      );
      if (!tabVerify.includes(artifact.sha256))
        errors.push(`${artifact.platform} tab missing SHA-256 in the verification section`);
    }
  } else {
    if (downloadInfo.executableAnchors.length > 0)
      errors.push(
        `download page exposes unavailable artifact links: ${downloadInfo.executableAnchors.join(', ')}`,
      );
    if (downloadInfo.text.includes(windowsArtifact?.sha256 ?? '___never___'))
      errors.push('download page exposes a SHA-256 before public release');

    // Unpublished metadata must not leak into the public JS bundle either.
    const staticDir = resolve('out', '_next', 'static');
    const bundleFiles = [];
    const walk = (dir) => {
      if (!existsSync(dir)) return;
      for (const name of readdirSync(dir)) {
        const full = resolve(dir, name);
        if (statSync(full).isDirectory()) walk(full);
        else if (full.endsWith('.js')) bundleFiles.push(full);
      }
    };
    walk(staticDir);
    const bundleText = bundleFiles.map((file) => readFileSync(file, 'utf8')).join('\n');
    const forbidden = [
      ...(windowsArtifact?.sha256 ? [windowsArtifact.sha256] : []),
      ...(windowsArtifact?.fileSize ? [String(windowsArtifact.fileSize)] : []),
      ...(productionManifest.gitCommit ? [productionManifest.gitCommit] : []),
      'installVerification',
    ];
    for (const secret of forbidden) {
      if (bundleText.includes(secret))
        errors.push(`public JS bundle exposes unpublished metadata: ${secret.slice(0, 24)}`);
    }
  }

  await page.goto(`${baseUrl}/docs/`, { waitUntil: 'networkidle' });
  const langHref = await page
    .locator('a[data-analytics-event="language_switch"]')
    .first()
    .getAttribute('href');
  if (langHref !== `${basePath}/en/docs/`)
    errors.push(`docs language switch href ${langHref} != ${basePath}/en/docs/`);
  if (langHref) {
    await page.goto(`${origin}${langHref}`, { waitUntil: 'networkidle' });
    const backHref = await page
      .locator('a[data-analytics-event="language_switch"]')
      .first()
      .getAttribute('href');
    if (backHref !== `${basePath}/docs/`)
      errors.push(`en docs language switch href ${backHref} != ${basePath}/docs/`);
  }

  const notFound = await page.goto(`${baseUrl}/does-not-exist/`, { waitUntil: 'networkidle' });
  if (notFound?.status() !== 404) errors.push(`unknown route status ${notFound?.status()} != 404`);

  await context.close();
  await browser.close();

  // Verify every internal link collected from rendered pages responds 200 (or redirects to 200).
  const checkedHrefs = [...allInternalHrefs].sort();
  const linkResults = [];
  for (const href of checkedHrefs) {
    const target = `${origin}${href.split('#')[0]}`;
    const response = await fetch(target, { redirect: 'follow' });
    linkResults.push({ href, status: response.status });
    if (response.status !== 200)
      errors.push(`rendered internal link ${href} -> HTTP ${response.status}`);
  }

  const report = {
    baseUrl,
    generatedAt: new Date().toISOString(),
    browser: chromePath && existsSync(chromePath) ? chromePath : 'playwright chromium',
    routeChecks: pages.length,
    routesChecked: routes.map((route) => route.path),
    viewports: viewports.map((viewport) => viewport.name),
    renderedInternalLinksChecked: linkResults.length,
    downloadPageArtifactAnchors: downloadInfo.executableAnchors,
    analyticsRequestsSeen: analyticsRequestsSeen.length,
    errors,
    result: errors.length === 0 ? 'pass' : 'fail',
  };
  const outPath = process.env.PRODUCTION_REPORT_PATH;
  if (outPath) writeFileSync(resolve(outPath), `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  console.log(JSON.stringify(report, null, 2));
  process.exitCode = errors.length === 0 ? 0 : 1;
} finally {
  server.kill();
}
