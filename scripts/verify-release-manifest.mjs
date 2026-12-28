#!/usr/bin/env node
/**
 * Validate `src/content/release-manifest.json` — the single source of truth for
 * the Download page. No network request is made: this checks the manifest's
 * internal consistency only (format/state rules), never that an asset exists.
 *
 * Rules live in `scripts/lib/release-manifest-rules.mjs` and are shared with
 * the unit tests.
 *
 * Usage: node scripts/verify-release-manifest.mjs
 * Exit codes: 0 valid, 1 invalid
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { validateReleaseManifest } from './lib/release-manifest-rules.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifestPath = path.join(root, 'src/content/release-manifest.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const { result, errors, warnings, summary } = validateReleaseManifest(manifest);

console.log(
  JSON.stringify(
    {
      result,
      manifest: 'src/content/release-manifest.json',
      schemaVersion: manifest.schemaVersion,
      version: manifest.version,
      tag: manifest.tag,
      releaseRepository: manifest.releaseRepository ?? null,
      artifacts: summary,
      warnings,
      errors,
      networkRequestsSent: 0,
    },
    null,
    2,
  ),
);

if (errors.length > 0) {
  for (const error of errors) console.error(`[verify-release-manifest] ${error}`);
  process.exit(1);
}
