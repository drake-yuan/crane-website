import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { NextConfig } from 'next';
import { deployBasePath, deployTarget } from './src/config/deploy';

const root = path.dirname(fileURLToPath(import.meta.url));
const sourceManifestPath = path.join(root, 'src', 'content', 'release-manifest.json');

/**
 * Build-time public projection of the single Release Manifest source.
 *
 * The client bundle must never ship unpublished hashes, exact byte counts,
 * build commits or internal verification labels. Only `AVAILABLE` artifacts
 * carry public download fields; every other status compiles to neutral values.
 *
 * Test-only hook: `CRANE_TEST_MANIFEST=tests/fixtures/manifest-available.json`
 * swaps the input for an isolated fixture so Playwright can verify AVAILABLE
 * without touching the production manifest. Production targets reject it.
 */
function resolveClientManifestAlias(): Record<string, string> {
  let inputPath = sourceManifestPath;
  const envPath = process.env.CRANE_TEST_MANIFEST;
  if (envPath) {
    if (deployTarget !== 'local') {
      throw new Error('CRANE_TEST_MANIFEST is only allowed for the local test target');
    }
    const resolved = path.resolve(root, envPath);
    const fixturesDir = path.join(root, 'tests', 'fixtures') + path.sep;
    if (!resolved.startsWith(fixturesDir) || !resolved.endsWith('.json')) {
      throw new Error('CRANE_TEST_MANIFEST must point to a .json file inside tests/fixtures/');
    }
    inputPath = resolved;
  }

  const raw = JSON.parse(readFileSync(inputPath, 'utf8'));
  const publicManifest = {
    schemaVersion: raw.schemaVersion,
    product: raw.product,
    version: raw.version,
    tag: raw.tag,
    releaseRepository: raw.releaseRepository ?? null,
    artifacts: (raw.artifacts ?? []).map((artifact: Record<string, unknown>) => {
      const base = {
        platform: artifact.platform,
        architecture: artifact.architecture,
        version: artifact.version,
        status: artifact.status,
        packageType: null,
        fileName: null,
        fileSize: null,
        sha256: null,
        signatureStatus: 'unknown',
        notarizationStatus: 'unknown',
        downloadUrl: null,
        releaseUrl: null,
      };
      if (artifact.status !== 'AVAILABLE') return base;
      return {
        ...base,
        packageType: artifact.packageType ?? null,
        fileName: artifact.fileName ?? null,
        fileSize: artifact.fileSize ?? null,
        sha256: artifact.sha256 ?? null,
        signatureStatus: artifact.signatureStatus ?? 'unknown',
        notarizationStatus: artifact.notarizationStatus ?? 'unknown',
        downloadUrl: artifact.downloadUrl ?? null,
        releaseUrl: artifact.releaseUrl ?? null,
      };
    }),
  };

  const generatedPath = path.join(
    root,
    'node_modules',
    '.cache',
    'crane-website',
    'release-manifest.public.json',
  );
  mkdirSync(path.dirname(generatedPath), { recursive: true });
  writeFileSync(generatedPath, `${JSON.stringify(publicManifest, null, 2)}\n`, 'utf8');
  return { [sourceManifestPath]: generatedPath };
}

const manifestAlias = resolveClientManifestAlias();

/**
 * The site is generated as a fully static bundle (`out/`) and served by a static
 * host (GitHub Pages or Netlify). No server runtime, no image optimizer, no
 * middleware: `/` is the Chinese page and `/en` is the English page, each with
 * its own root layout so the document `lang` attribute is correct in both.
 *
 * `basePath` comes from the selected deploy target (`src/config/deploy.ts`):
 * `/crane-website` for the GitHub Pages project site, `''` at the Netlify
 * domain root. Next.js then prefixes `_next/*` and the router links itself.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: 'export',
  trailingSlash: true,
  basePath: deployBasePath,
  assetPrefix: deployBasePath || undefined,
  images: {
    unoptimized: true,
  },
  webpack: (config) => {
    config.resolve.alias = { ...config.resolve.alias, ...manifestAlias };
    return config;
  },
};

export default nextConfig;
