#!/usr/bin/env node
/**
 * Validate `src/content/release-manifest.json` — the single source of truth for
 * the Download page. No network request is made: this checks the manifest's
 * internal consistency only (format/state rules), never that an asset exists.
 *
 * Rules:
 *   - schemaVersion 2, tag === `v${version}`, at least one artifact
 *   - status is one of AVAILABLE | COMING_SOON | BLOCKED
 *   - AVAILABLE requires: GitHub Release asset URL for this tag that ends with
 *     `fileName`, positive `fileSize`, 64-hex `sha256`, and a matching
 *     `releaseUrl`
 *   - any other status must NOT carry a `downloadUrl` (configuring a URL alone
 *     never makes an artifact downloadable)
 *   - macOS may only be AVAILABLE when it has a real DMG asset + notarization
 *     is not `unknown`
 *
 * Usage: node scripts/verify-release-manifest.mjs
 * Exit codes: 0 valid, 1 invalid
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifestPath = path.join(root, 'src/content/release-manifest.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

const STATUSES = new Set(['AVAILABLE', 'COMING_SOON', 'BLOCKED']);
const errors = [];
const warnings = [];

const downloadUrlPattern =
  /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/releases\/download\/v[^/]+\/[^/]+$/u;
const releaseUrlPattern =
  /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/releases\/tag\/v[^/]+$/u;
const sha256Pattern = /^[a-f0-9]{64}$/u;

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

if (manifest.schemaVersion !== 2) {
  errors.push(`schemaVersion must be 2 (got ${JSON.stringify(manifest.schemaVersion)})`);
}
if (!isNonEmptyString(manifest.version)) errors.push('version is missing');
if (manifest.tag !== `v${manifest.version}`) {
  errors.push(`tag ${JSON.stringify(manifest.tag)} does not match v${manifest.version}`);
}
if (!Array.isArray(manifest.artifacts) || manifest.artifacts.length === 0) {
  errors.push('artifacts must be a non-empty array');
}

const artifacts = Array.isArray(manifest.artifacts) ? manifest.artifacts : [];
const summary = [];

for (const artifact of artifacts) {
  const id = `${artifact.platform ?? '?'}/${artifact.architecture ?? '?'}`;
  if (!isNonEmptyString(artifact.platform)) errors.push(`${id}: platform is missing`);
  if (!isNonEmptyString(artifact.architecture)) errors.push(`${id}: architecture is missing`);
  if (artifact.version !== manifest.version) {
    errors.push(
      `${id}: version ${JSON.stringify(artifact.version)} != manifest ${manifest.version}`,
    );
  }
  if (!STATUSES.has(artifact.status)) {
    errors.push(`${id}: status must be one of AVAILABLE, COMING_SOON, BLOCKED`);
  }

  const hasDownloadUrl = artifact.downloadUrl !== null && artifact.downloadUrl !== undefined;
  const downloadUrlValid =
    isNonEmptyString(artifact.downloadUrl) &&
    downloadUrlPattern.test(artifact.downloadUrl) &&
    isNonEmptyString(artifact.fileName) &&
    artifact.downloadUrl.endsWith(`/${artifact.fileName}`);

  if (artifact.status === 'AVAILABLE') {
    if (!downloadUrlValid) {
      errors.push(
        `${id}: AVAILABLE needs a GitHub Release asset URL ending with fileName (github.com/<owner>/<repo>/releases/download/v<version>/<file>)`,
      );
    }
    if (!isNonEmptyString(artifact.fileName)) errors.push(`${id}: AVAILABLE requires fileName`);
    if (!Number.isInteger(artifact.fileSize) || artifact.fileSize <= 0) {
      errors.push(`${id}: AVAILABLE requires a positive integer fileSize`);
    }
    if (!isNonEmptyString(artifact.sha256) || !sha256Pattern.test(artifact.sha256)) {
      errors.push(`${id}: AVAILABLE requires a lowercase 64-hex sha256`);
    }
    if (
      !isNonEmptyString(artifact.releaseUrl) ||
      !releaseUrlPattern.test(artifact.releaseUrl) ||
      !artifact.releaseUrl.endsWith(`/${manifest.tag}`)
    ) {
      errors.push(`${id}: AVAILABLE requires a GitHub releaseUrl ending with /${manifest.tag}`);
    }
    if (!isNonEmptyString(artifact.signatureStatus) || artifact.signatureStatus === 'unknown') {
      errors.push(`${id}: AVAILABLE requires a known signatureStatus`);
    }
    if (
      !isNonEmptyString(artifact.notarizationStatus) ||
      artifact.notarizationStatus === 'unknown'
    ) {
      errors.push(`${id}: AVAILABLE requires a known notarizationStatus`);
    }
    if (artifact.platform === 'macos' && artifact.notarizationStatus !== 'notarized') {
      errors.push(`${id}: macOS cannot be AVAILABLE before notarization`);
    }
  } else {
    if (hasDownloadUrl) {
      errors.push(`${id}: status ${artifact.status} must keep downloadUrl null`);
    }
    if (isNonEmptyString(artifact.sha256) && !sha256Pattern.test(artifact.sha256)) {
      errors.push(`${id}: sha256 is not a lowercase 64-hex digest`);
    }
    if (
      artifact.fileSize !== null &&
      artifact.fileSize !== undefined &&
      (!Number.isInteger(artifact.fileSize) || artifact.fileSize <= 0)
    ) {
      errors.push(`${id}: fileSize must be a positive integer or null`);
    }
  }

  if (
    artifact.status === 'COMING_SOON' &&
    (isNonEmptyString(artifact.sha256) || isNonEmptyString(artifact.fileName))
  ) {
    warnings.push(`${id}: COMING_SOON still lists file metadata — keep it unpublished until built`);
  }
  summary.push({
    platform: artifact.platform,
    architecture: artifact.architecture,
    status: artifact.status,
    downloadUrl: artifact.downloadUrl,
    fileName: artifact.fileName,
    fileSize: artifact.fileSize,
  });
}

const platforms = new Set(artifacts.map((artifact) => artifact.platform));
for (const required of ['windows', 'macos']) {
  if (!platforms.has(required)) warnings.push(`no ${required} artifact listed`);
}

console.log(
  JSON.stringify(
    {
      result: errors.length === 0 ? 'valid' : 'invalid',
      manifest: 'src/content/release-manifest.json',
      schemaVersion: manifest.schemaVersion,
      version: manifest.version,
      tag: manifest.tag,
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
