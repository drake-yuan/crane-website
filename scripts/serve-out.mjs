/**
 * Minimal static server for the exported `out/` directory.
 * Used by `npm run preview` and by the Playwright suite, so tests exercise the
 * same files a static host serves. No dependencies.
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(process.cwd(), 'out');
const port = Number(process.env.PORT ?? 3200);
/**
 * Set BASE_PATH=/crane-website to mimic the GitHub Pages project-site layout:
 * the bundle is served under that prefix, exactly like the real host.
 */
const basePath = process.env.BASE_PATH ?? '';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

async function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  const candidates = [];
  if (clean.endsWith('/')) candidates.push(`${clean}index.html`);
  else {
    candidates.push(clean);
    candidates.push(`${clean}/index.html`);
    candidates.push(`${clean}.html`);
  }
  for (const candidate of candidates) {
    const file = path.join(root, candidate);
    if (!file.startsWith(root)) continue;
    try {
      const info = await stat(file);
      if (info.isFile()) return file;
    } catch {
      /* try next candidate */
    }
  }
  return null;
}

const server = createServer(async (req, res) => {
  let urlPath = req.url ?? '/';
  if (basePath) {
    if (urlPath === basePath) {
      // Match the host: /crane-website -> /crane-website/
      res.writeHead(301, { location: `${basePath}/` });
      res.end();
      return;
    }
    if (!urlPath.startsWith(`${basePath}/`)) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end(`Not found: everything lives under ${basePath}/`);
      return;
    }
    urlPath = urlPath.slice(basePath.length);
  }
  const file = await resolveFile(urlPath);
  if (!file) {
    try {
      const notFound = await readFile(path.join(root, '404.html'));
      res.writeHead(404, { 'content-type': types['.html'] });
      res.end(notFound);
    } catch {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Not found');
    }
    return;
  }
  const body = await readFile(file);
  res.writeHead(200, {
    'content-type': types[path.extname(file)] ?? 'application/octet-stream',
    'cache-control': 'no-store',
  });
  res.end(body);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`[preview] serving ${root} at http://127.0.0.1:${port}${basePath}/`);
});
