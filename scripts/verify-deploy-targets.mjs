#!/usr/bin/env node
/**
 * Two-target deploy verification: GitHub Pages sub-path and Netlify root.
 *
 * For every target listed in `src/config/deploy-targets.json`:
 *   1. clean build (`scripts/build-target.mjs`) — the previous target's `out/`
 *      and `.next/` are wiped first, so artifacts can never be mixed
 *   2. snapshot `out/` to `test-results/deploy-targets/<target>/out`
 *   3. static checks on the snapshot:
 *        - every root-relative href/src/srcSet/poster and og:image resolves to a
 *          file in `out/` (exact case, real file)
 *        - the reference carries this target's base path — `/crane-website/...`
 *          for GitHub Pages, no `/crane-website` prefix for Netlify
 *        - canonical, sitemap, robots.txt, llms.txt and manifest use this
 *          target's origin; no other target's origin leaks into HTML/text
 *        - every file under `public/` is present in the build output
 *        - CSS url() and JS chunk base paths follow the same rules
 *   4. scripts/check-static-links.mjs (routes, anchors, sitemap, img alt)
 *   5. scripts/verify-production.mjs in a real browser (routes, images, internal
 *      links, language switch, 404) with `out/` served like the real host
 *
 * Usage: node scripts/verify-deploy-targets.mjs [--targets a,b] [--skip-browser] [--json path]
 */
import { spawnSync } from 'node:child_process';
import {
  cpSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildTarget, readDeployTargets } from './build-target.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'out');
const resultsDir = path.join(root, 'test-results', 'deploy-targets');
const SITE_SENTINEL = 'https://site.invalid';

/** Build env for verification: target defaults only, no analytics ids, no overrides. */
const CLEAN_BUILD_ENV = {
  NEXT_PUBLIC_SITE_URL: '',
  NEXT_PUBLIC_CRANE_POSTHOG_ENABLED: '',
  NEXT_PUBLIC_CRANE_POSTHOG_KEY: '',
  NEXT_PUBLIC_CRANE_BAIDU_ENABLED: '',
  NEXT_PUBLIC_CRANE_BAIDU_SITE_ID: '',
};

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const hasValue = argv[i + 1] !== undefined && !argv[i + 1].startsWith('--');
    args[token.slice(2)] = hasValue ? argv[++i] : 'true';
  }
  return args;
}

function walk(dir, base = dir) {
  const files = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) files.push(...walk(full, base));
    else files.push(path.relative(base, full).split(path.sep).join('/'));
  }
  return files;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
}

function text(urlPath) {
  try {
    return decodeURIComponent(urlPath);
  } catch {
    return urlPath;
  }
}

/** Static checks on one target's snapshot. Returns { errors, checked, ... }. */
export function verifySnapshot(target, table, snapshotDir) {
  const profile = table.targets[target];
  const basePath = profile.basePath;
  const origin = profile.origin;
  const expectedUrl = new URL(origin);
  const expectedCanonical = origin.replace(/\/+$/u, '');

  const errors = [];
  const files = walk(snapshotDir);
  const exact = new Set(files);
  const lower = new Map(files.map((file) => [file.toLowerCase(), file]));
  const htmlFiles = files.filter((file) => file.endsWith('.html')).sort();
  const checked = { references: 0, cssUrls: 0, sitemapUrls: 0 };

  // Base paths and origins that belong to the other targets: never allowed here.
  const foreignBasePaths = Object.entries(table.targets)
    .filter(([name, value]) => name !== target && value.basePath !== basePath)
    .map(([, value]) => value.basePath)
    .filter(Boolean);
  const foreignHosts = Object.entries(table.targets)
    .filter(([name, value]) => name !== target && value.origin !== origin)
    .map(([, value]) => new URL(value.origin).host);

  const prefixAllowed = (urlPath) => {
    if (basePath) return urlPath === basePath || urlPath.startsWith(`${basePath}/`);
    return !foreignBasePaths.some((p) => urlPath === p || urlPath.startsWith(`${p}/`));
  };

  const findExact = (urlPath) => {
    const raw = text(urlPath).split('#')[0].split('?')[0];
    const rel = raw.replace(/^\/+/u, '');
    const candidates =
      rel === '' || raw.endsWith('/')
        ? [rel === '' ? 'index.html' : `${rel}index.html`]
        : [rel, `${rel}/index.html`, `${rel}.html`];
    for (const candidate of candidates) {
      if (exact.has(candidate)) return { file: candidate };
      const caseMatch = lower.get(candidate.toLowerCase());
      if (caseMatch) return { caseMismatch: `${candidate} (on disk: ${caseMatch})` };
    }
    return null;
  };

  const reportLookup = (urlPath, where, raw) => {
    const found = findExact(urlPath);
    if (!found) errors.push(`${where}: missing file for ${raw} -> ${urlPath}`);
    else if (found.caseMismatch)
      errors.push(`${where}: case mismatch for ${raw} -> ${found.caseMismatch}`);
  };

  /** urlPath is the browser pathname, i.e. it includes the base path. */
  const checkRootPath = (urlPath, where, raw) => {
    checked.references += 1;
    if (basePath && urlPath.startsWith(`${basePath}${basePath}`)) {
      errors.push(`${where}: doubled base path ${urlPath} (${raw})`);
      return;
    }
    if (!prefixAllowed(urlPath)) {
      errors.push(
        basePath
          ? `${where}: ${raw} is outside the ${basePath}/ base path`
          : `${where}: ${raw} carries a foreign base path (expected root-relative /...)`,
      );
      return;
    }
    const sitePath = basePath
      ? urlPath === basePath
        ? '/'
        : urlPath.slice(basePath.length) || '/'
      : urlPath;
    reportLookup(sitePath, where, raw);
  };

  const checkReference = (rawValue, pageRel) => {
    const raw = rawValue.trim();
    if (!raw || raw.startsWith('#') || /^(?:data|mailto|tel|javascript):/iu.test(raw)) return;
    const pageDir = pageRel.split('/').slice(0, -1).join('/');
    const pageUrl = `${SITE_SENTINEL}${basePath}/${pageDir ? `${pageDir}/` : ''}`;
    let url;
    try {
      if (raw.startsWith('//')) url = new URL(`https:${raw}`);
      else if (/^https?:\/\//iu.test(raw)) url = new URL(raw);
      else url = new URL(raw, pageUrl);
    } catch {
      errors.push(`${pageRel}: unparsable URL ${raw}`);
      return;
    }
    if (url.origin !== expectedUrl.origin && url.origin !== SITE_SENTINEL) return; // third-party link
    checkRootPath(url.pathname, pageRel, raw);
  };

  // --- HTML -----------------------------------------------------------------
  for (const htmlRel of htmlFiles) {
    const html = readFileSync(path.join(snapshotDir, htmlRel), 'utf8');
    for (const match of html.matchAll(/\b(?:href|src|poster)="([^"]*)"/gu)) {
      checkReference(match[1], htmlRel);
    }
    for (const match of html.matchAll(/\b(?:srcSet|srcset)="([^"]*)"/gu)) {
      for (const entry of match[1].split(',')) {
        const [url, ...descriptor] = entry.trim().split(/\s+/u);
        if (url) checkReference(url, htmlRel);
        if (descriptor.length === 0)
          errors.push(`${htmlRel}: srcSet entry without descriptor: ${entry}`);
      }
    }
    for (const tag of html.match(/<meta\b[^>]*>/gu) ?? []) {
      if (!/(?:property|name)="(?:og:image|twitter:image)"/u.test(tag)) continue;
      const content = /\bcontent="([^"]*)"/u.exec(tag)?.[1];
      if (content) checkReference(content, htmlRel);
    }
    for (const foreign of foreignHosts) {
      if (html.includes(foreign))
        errors.push(`${htmlRel}: references another target's host ${foreign}`);
    }
    if (basePath && html.includes(`${basePath}${basePath}`)) {
      errors.push(`${htmlRel}: doubled base path ${basePath}${basePath}`);
    }
  }

  // --- canonical / origin ---------------------------------------------------
  const indexHtml = readFileSync(path.join(snapshotDir, 'index.html'), 'utf8');
  const readAttr = (html, tagPattern, attr) =>
    new RegExp(`${tagPattern}[^>]*\\b${attr}="([^"]*)"`, 'u').exec(html)?.[1] ?? null;
  const canonicalOf = (html) => readAttr(html, '<link[^>]*rel="canonical"', 'href');
  const zhCanonical = canonicalOf(indexHtml);
  if (zhCanonical !== `${expectedCanonical}/`) {
    errors.push(`index.html: canonical ${zhCanonical} != ${expectedCanonical}/`);
  }
  if (exact.has('en/index.html')) {
    const enHtml = readFileSync(path.join(snapshotDir, 'en/index.html'), 'utf8');
    const enCanonical = canonicalOf(enHtml);
    if (enCanonical !== `${expectedCanonical}/en/`) {
      errors.push(`en/index.html: canonical ${enCanonical} != ${expectedCanonical}/en/`);
    }
  }

  // --- brand icon reference (the sample URL from the bug report) -----------
  const brandRef = `${basePath}/brand/crane-app-icon.png`;
  if (!indexHtml.includes(`"${brandRef}"`)) {
    errors.push(`index.html: expected brand icon reference ${brandRef} not found`);
  }
  if (!exact.has('brand/crane-app-icon.png'))
    errors.push('brand/crane-app-icon.png missing from build output');

  // --- every public/ file must be in the export -----------------------------
  for (const publicFile of walk(path.join(root, 'public'))) {
    if (!exact.has(publicFile)) errors.push(`public/${publicFile} missing from build output`);
  }

  // --- CSS url() -------------------------------------------------------------
  const cssFiles = files.filter((file) => file.endsWith('.css'));
  for (const cssRel of cssFiles) {
    const css = readFileSync(path.join(snapshotDir, cssRel), 'utf8');
    for (const match of css.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gu)) {
      const raw = match[2].trim();
      if (!raw || /^(?:data:|https?:\/\/|\/\/)/iu.test(raw)) continue;
      checked.cssUrls += 1;
      const cssDir = cssRel.split('/').slice(0, -1).join('/');
      const resolved = new URL(raw, `${SITE_SENTINEL}${basePath}/${cssDir ? `${cssDir}/` : ''}`)
        .pathname;
      checkRootPath(resolved, cssRel, raw);
    }
    for (const foreign of foreignBasePaths) {
      if (new RegExp(`["']${escapeRegExp(foreign)}[/"']`, 'u').test(css)) {
        errors.push(`${cssRel}: references foreign base path ${foreign}`);
      }
    }
  }

  // --- JS chunks -------------------------------------------------------------
  const chunkFiles = files.filter(
    (file) => file.startsWith('_next/static/') && file.endsWith('.js'),
  );
  if (!chunkFiles.some((file) => file.includes('/chunks/') || file.includes('/app/'))) {
    errors.push('no JS chunks found under _next/static');
  }
  const allJs = chunkFiles
    .map((file) => readFileSync(path.join(snapshotDir, file), 'utf8'))
    .join('\n');
  if (basePath) {
    if (!allJs.includes(`"${basePath}/_next/"`)) {
      errors.push(`JS chunks: router public path ${basePath}/_next/ not found`);
    }
    const cssLink = `href="${basePath}/_next/static/css/`;
    if (!indexHtml.includes(cssLink))
      errors.push(`index.html: stylesheet link ${cssLink}... not found`);
  } else {
    // A root-served build must not carry another target's sub-path router base.
    // (The target table itself is bundled for the client, so the check targets
    // the router's own literals instead of the bare string.)
    for (const foreign of foreignBasePaths) {
      for (const hint of [`"${foreign}/_next/"`, `basePath:"${foreign}"`]) {
        if (allJs.includes(hint))
          errors.push(`JS chunks: foreign router base path ${hint} present`);
      }
    }
    if (!allJs.includes('p="/_next/"'))
      errors.push('JS chunks: root router public path /_next/ not found');
    if (!indexHtml.includes('href="/_next/static/css/')) {
      errors.push('index.html: root-relative stylesheet link not found');
    }
  }

  // --- sitemap / robots / llms.txt -------------------------------------------
  const sitemap = readFileSync(path.join(snapshotDir, 'sitemap.xml'), 'utf8');
  for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/gu)) {
    checked.sitemapUrls += 1;
    let url;
    try {
      url = new URL(match[1]);
    } catch {
      errors.push(`sitemap.xml: invalid URL ${match[1]}`);
      continue;
    }
    if (url.origin !== expectedUrl.origin) {
      errors.push(`sitemap.xml: ${match[1]} is not on ${expectedUrl.origin}`);
      continue;
    }
    checkRootPath(url.pathname, 'sitemap.xml', match[1]);
  }
  if (checked.sitemapUrls === 0) errors.push('sitemap.xml: no <loc> entries');

  const robots = readFileSync(path.join(snapshotDir, 'robots.txt'), 'utf8');
  if (!robots.includes(`Sitemap: ${expectedCanonical}/sitemap.xml`)) {
    errors.push(`robots.txt: missing Sitemap: ${expectedCanonical}/sitemap.xml`);
  }
  if (!robots.includes(`Host: ${expectedCanonical}`)) {
    errors.push(`robots.txt: missing Host: ${expectedCanonical}`);
  }

  const llms = readFileSync(path.join(snapshotDir, 'llms.txt'), 'utf8');
  if (!llms.includes(`${expectedCanonical}/download/`)) {
    errors.push(`llms.txt: does not link ${expectedCanonical}/download/`);
  }
  for (const match of llms.matchAll(/\]\((https?:\/\/[^)]+)\)/gu)) {
    let url;
    try {
      url = new URL(match[1]);
    } catch {
      errors.push(`llms.txt: invalid URL ${match[1]}`);
      continue;
    }
    if (url.origin !== expectedUrl.origin) continue;
    checkRootPath(url.pathname, 'llms.txt', match[1]);
  }

  // --- manifest ---------------------------------------------------------------
  let manifest = null;
  try {
    manifest = JSON.parse(readFileSync(path.join(snapshotDir, 'manifest.webmanifest'), 'utf8'));
  } catch (error) {
    errors.push(`manifest.webmanifest: unreadable (${error.message})`);
  }
  if (manifest) {
    for (const icon of manifest.icons ?? []) {
      const src = String(icon.src ?? '');
      if (!src) continue;
      const resolved = new URL(src, `${SITE_SENTINEL}${basePath}/manifest.webmanifest`).pathname;
      checkRootPath(resolved, 'manifest.webmanifest', src);
    }
  }

  // --- text files must not name another target's host --------------------------
  for (const file of ['sitemap.xml', 'robots.txt', 'llms.txt', 'manifest.webmanifest']) {
    if (!exact.has(file)) continue;
    const body = readFileSync(path.join(snapshotDir, file), 'utf8');
    for (const foreign of foreignHosts) {
      if (body.includes(foreign))
        errors.push(`${file}: references another target's host ${foreign}`);
    }
  }

  return {
    target,
    basePath: basePath === '' ? '/' : basePath,
    origin,
    files: files.length,
    htmlFiles: htmlFiles.length,
    checked,
    brandIconReference: brandRef,
    errors,
    result: errors.length === 0 ? 'pass' : 'fail',
  };
}

function runStaticLinks(target, table, snapshotDir) {
  const basePath = table.targets[target].basePath;
  const result = spawnSync(
    process.execPath,
    [
      path.join(root, 'scripts', 'check-static-links.mjs'),
      '--dir',
      snapshotDir,
      '--base-path',
      basePath,
    ],
    { cwd: root, encoding: 'utf8' },
  );
  let summary = null;
  try {
    summary = JSON.parse(result.stdout);
  } catch {
    /* reported below */
  }
  const errors = [];
  if (result.status !== 0) errors.push(`check-static-links failed (exit ${result.status})`);
  for (const error of summary?.errors ?? []) errors.push(`check-static-links: ${error}`);
  return {
    result: errors.length === 0 ? 'pass' : 'fail',
    checkedInternalReferences: summary?.checkedInternalReferences ?? null,
    sitemapUrls: summary?.sitemapUrls ?? null,
    errors,
  };
}

function runBrowser(target, table) {
  const basePath = table.targets[target].basePath;
  const port = target === 'github-pages' ? 3211 : 3212;
  const reportPath = path.join(resultsDir, target, 'browser.json');
  mkdirSync(path.dirname(reportPath), { recursive: true });
  rmSync(reportPath, { force: true });
  const result = spawnSync(
    process.execPath,
    [path.join(root, 'scripts', 'verify-production.mjs')],
    {
      cwd: root,
      encoding: 'utf8',
      timeout: 600_000,
      env: {
        ...process.env,
        VERIFY_BASE_PATH: basePath === '' ? '' : basePath,
        PORT: String(port),
        PRODUCTION_REPORT_PATH: reportPath,
      },
    },
  );
  const errors = [];
  let report = null;
  try {
    report = JSON.parse(readFileSync(reportPath, 'utf8'));
  } catch {
    /* reported below */
  }
  if (result.status !== 0) errors.push(`verify-production failed (exit ${result.status})`);
  for (const error of report?.errors ?? []) errors.push(`verify-production: ${error}`);
  if (!report && result.stderr)
    errors.push(`verify-production stderr: ${result.stderr.trim().slice(-800)}`);
  return {
    result: errors.length === 0 ? 'pass' : 'fail',
    routeChecks: report?.routeChecks ?? null,
    renderedInternalLinksChecked: report?.renderedInternalLinksChecked ?? null,
    baseUrl: report?.baseUrl ?? null,
    reportPath: path.relative(root, reportPath).split(path.sep).join('/'),
    errors,
  };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const table = readDeployTargets();
  const targets = (args.targets ?? 'github-pages,netlify')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
  for (const target of targets) {
    if (!Object.hasOwn(table.targets, target)) {
      console.error(`[verify-deploy] unknown target "${target}"`);
      process.exit(2);
    }
  }

  const report = {
    generatedAt: new Date().toISOString(),
    targets: {},
    result: 'fail',
  };
  const allErrors = [];

  for (const target of targets) {
    console.log(`\n[verify-deploy] building target: ${target}`);
    buildTarget(target, CLEAN_BUILD_ENV);

    const snapshotDir = path.join(resultsDir, target, 'out');
    rmSync(snapshotDir, { recursive: true, force: true });
    mkdirSync(path.dirname(snapshotDir), { recursive: true });
    cpSync(outDir, snapshotDir, { recursive: true });

    const staticResult = verifySnapshot(target, table, snapshotDir);
    const linkResult = runStaticLinks(target, table, snapshotDir);
    const browserResult = args['skip-browser'] ? null : runBrowser(target, table);
    const errors = [...staticResult.errors, ...linkResult.errors, ...(browserResult?.errors ?? [])];

    report.targets[target] = {
      ...staticResult,
      staticResult: staticResult.result,
      staticLinkCheck: linkResult,
      browserCheck: browserResult,
      errors,
      result: errors.length === 0 ? 'pass' : 'fail',
    };
    allErrors.push(...errors.map((error) => `${target}: ${error}`));
    console.log(
      `[verify-deploy] ${target}: ${report.targets[target].result} (${errors.length} errors)`,
    );
    for (const error of errors) console.log(`  - ${error}`);
  }

  report.errors = allErrors;
  report.result = allErrors.length === 0 ? 'pass' : 'fail';

  const reportPath = args.json ? path.resolve(args.json) : path.join(resultsDir, 'report.json');
  mkdirSync(path.dirname(reportPath), { recursive: true });
  writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');

  for (const target of targets) {
    const entry = report.targets[target];
    console.log(
      `\n${target}: basePath=${entry.basePath} origin=${entry.origin} files=${entry.files} ` +
        `refs=${entry.checked.references} brand=${entry.brandIconReference} → ${entry.result}`,
    );
  }
  console.log(`report: ${reportPath}`);
  console.log(`RESULT: ${report.result}`);
  process.exit(report.result === 'pass' ? 0 : 1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
