#!/usr/bin/env node
/**
 * Static verification of an exported static site (any deploy target).
 *
 * Checks every exported HTML file for:
 *   - root-relative href/src targets that resolve to a real file in `out/`
 *   - fragments (`#id`) that exist on the target page
 *   - missing `alt` attributes on <img>
 *   - sitemap URLs that resolve to an exported page
 *
 * `--base-path` is the sub-path the bundle was built for: `/crane-website` for
 * the GitHub Pages target, `''` (empty) for the root-served Netlify target.
 *
 * Usage: node scripts/check-static-links.mjs [--dir out] [--base-path /crane-website] [--json report.json]
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    // An empty value is meaningful here (`--base-path ''` = root-served build).
    const hasValue = argv[i + 1] !== undefined && !argv[i + 1].startsWith('--');
    args[key] = hasValue ? argv[++i] : 'true';
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
const outDir = resolve(args.dir ?? 'out');
const basePath = (args['base-path'] ?? '/crane-website').replace(/\/+$/u, '');

function walk(dir) {
  const files = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

function posix(p) {
  return p.split(sep).join('/');
}

function routeForFile(file) {
  const rel = posix(relative(outDir, file));
  if (rel === '404.html') return `${basePath}/404`;
  if (rel === 'index.html') return `${basePath}/`;
  if (rel.endsWith('/index.html')) return `${basePath}/${rel.slice(0, -'index.html'.length)}`;
  return `${basePath}/${rel}`;
}

function htmlForUrlPath(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    decodeURIComponent(urlPath);
    decoded = urlPath;
  }
  const rel = decoded.replace(/^\/+/u, '');
  const candidates = [];
  if (decoded.endsWith('/')) candidates.push(join(outDir, rel, 'index.html'));
  else {
    candidates.push(join(outDir, rel));
    candidates.push(join(outDir, rel, 'index.html'));
    candidates.push(join(outDir, `${rel}.html`));
  }
  return candidates.find((candidate) => existsSync(candidate) && statSync(candidate).isFile());
}

function hasId(html, id) {
  const escaped = id.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
  return new RegExp(`\\bid=["']${escaped}["']`, 'u').test(html);
}

if (!existsSync(outDir)) {
  console.error(`[check-static-links] missing output directory: ${outDir}`);
  process.exit(2);
}

const htmlFiles = walk(outDir)
  .filter((file) => file.endsWith('.html'))
  .sort();
const htmlCache = new Map();
const htmlFor = (file) => {
  if (!htmlCache.has(file)) htmlCache.set(file, readFileSync(file, 'utf8'));
  return htmlCache.get(file);
};

const errors = [];
let checked = 0;
let external = 0;
const pages = [];

for (const file of htmlFiles) {
  const html = htmlFor(file);
  const pageRoute = routeForFile(file);
  const imgs = [...html.matchAll(/<img\b[^>]*>/gu)].map((match) => match[0]);
  for (const img of imgs) {
    if (!/\balt=/u.test(img)) errors.push(`${pageRoute}: <img> without alt attribute`);
  }
  pages.push(pageRoute);

  for (const match of html.matchAll(/\b(href|src)="([^"]*)"/gu)) {
    const attr = match[1];
    const raw = match[2].trim();
    if (
      raw === '' ||
      raw.startsWith('data:') ||
      raw.startsWith('mailto:') ||
      raw.startsWith('tel:')
    )
      continue;
    if (/^https?:\/\//u.test(raw) || raw.startsWith('//')) {
      external += 1;
      continue;
    }
    checked += 1;
    if (raw.startsWith('#')) {
      const id = raw.slice(1);
      if (id && !hasId(html, id))
        errors.push(`${pageRoute}: missing on-page anchor ${raw} (${attr})`);
      continue;
    }
    const [beforeHash, hash = ''] = raw.split('#');
    const [pathPart] = beforeHash.split('?');
    let target;
    if (pathPart.startsWith(basePath)) {
      target = htmlForUrlPath(pathPart.slice(basePath.length) || '/');
    } else if (pathPart.startsWith('/')) {
      errors.push(`${pageRoute}: root-relative URL is outside basePath ${basePath}: ${raw}`);
      continue;
    } else {
      const dir = posix(relative(outDir, file)).split('/').slice(0, -1).join('/');
      const normalised = new URL(pathPart, `https://local.invalid/${dir}/`).pathname;
      if (normalised.startsWith(basePath)) {
        target = htmlForUrlPath(normalised.slice(basePath.length) || '/');
      } else {
        target = htmlForUrlPath(normalised);
      }
    }
    if (!target) {
      errors.push(`${pageRoute}: broken ${attr} ${raw}`);
      continue;
    }
    if (hash && target.endsWith('.html') && !hasId(htmlFor(target), hash)) {
      errors.push(`${pageRoute}: missing anchor #${hash} on ${routeForFile(target)} (${raw})`);
    }
  }
}

let sitemapUrls = 0;
const sitemapPath = join(outDir, 'sitemap.xml');
if (existsSync(sitemapPath)) {
  const xml = readFileSync(sitemapPath, 'utf8');
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/gu)) {
    sitemapUrls += 1;
    let pathname;
    try {
      pathname = new URL(match[1]).pathname;
    } catch {
      errors.push(`sitemap.xml: invalid URL ${match[1]}`);
      continue;
    }
    if (!htmlForUrlPath(pathname)) {
      const relativePath =
        basePath && pathname === basePath
          ? '/'
          : basePath && pathname.startsWith(`${basePath}/`)
            ? pathname.slice(basePath.length) || '/'
            : pathname;
      if (!htmlForUrlPath(relativePath)) {
        errors.push(`sitemap.xml: URL does not resolve to exported page: ${match[1]}`);
      }
    }
  }
} else {
  errors.push('sitemap.xml missing from export');
}

for (const required of ['index.html', '404.html', 'robots.txt', 'llms.txt', 'en/index.html']) {
  if (!existsSync(join(outDir, required))) errors.push(`missing required export file: ${required}`);
}

const summary = {
  basePath,
  pages: pages.length,
  htmlFiles,
  checkedInternalReferences: checked,
  externalReferences: external,
  sitemapUrls,
  errors,
  result: errors.length === 0 ? 'pass' : 'fail',
};
if (args.json) writeFileSync(resolve(args.json), `${JSON.stringify(summary, null, 2)}\n`, 'utf8');
console.log(JSON.stringify(summary, null, 2));
process.exit(errors.length === 0 ? 0 : 1);
