/**
 * Pure Release Manifest validation rules — the single source of truth shared
 * by `npm run verify:manifest` and the unit test suite.
 *
 * This performs static consistency checks only. It never makes a network
 * request and never pretends to verify that a remote GitHub Release asset
 * exists; remote asset verification belongs to the desktop release process.
 */

export const ARTIFACT_STATUSES = new Set([
  'AVAILABLE',
  'BUILD_COMPLETE_PENDING_RELEASE',
  'COMING_SOON',
  'UNSUPPORTED',
  'BLOCKED',
]);

const REPOSITORY = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/u;
const SHA256 = /^[a-f0-9]{64}$/u;

// Keep these enums identical to src/lib/release-gate.ts so static validation and
// the runtime download gate can never disagree on what "AVAILABLE" means.
const SIGNATURE_STATUSES = new Set(['signed', 'unsigned']);
// `not_notarized` is an explicit declaration (unsigned macOS 0.1.0 DMG); the
// Download page must disclose the Gatekeeper notice for it.
const NOTARIZATION_STATUSES = new Set(['notarized', 'not_notarized', 'not_applicable']);

const FILE_EXTENSIONS = {
  windows: /\.(exe|msi)$/iu,
  macos: /\.dmg$/iu,
  linux: /\.(AppImage|deb)$/iu,
};

const LINUX_PACKAGE_EXTENSIONS = {
  appimage: /\.appimage$/iu,
  deb: /\.deb$/iu,
};

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function parseGitHubUrl(raw, kind, tag, fileName) {
  if (!isNonEmptyString(raw) || !tag) return null;
  let url;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' || url.hostname !== 'github.com') return null;
  const parts = url.pathname.split('/').filter(Boolean);
  if (parts.length < 5 || parts[2] !== 'releases') return null;
  const repo = `${parts[0]}/${parts[1]}`;
  if (!REPOSITORY.test(repo)) return null;
  if (kind === 'tag') {
    return parts.length === 5 && parts[3] === 'tag' && parts[4] === tag ? repo : null;
  }
  return parts.length === 6 &&
    parts[3] === 'download' &&
    parts[4] === tag &&
    fileName &&
    parts[5] === fileName
    ? repo
    : null;
}

/**
 * @param {unknown} manifest
 * @returns {{ result: 'valid' | 'invalid', errors: string[], warnings: string[], summary: object[] }}
 */
export function validateReleaseManifest(manifest) {
  const errors = [];
  const warnings = [];
  const summary = [];

  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) {
    return {
      result: 'invalid',
      errors: ['manifest must be a JSON object'],
      warnings,
      summary,
    };
  }

  if (manifest.schemaVersion !== 2) {
    errors.push(`schemaVersion must be 2 (got ${JSON.stringify(manifest.schemaVersion)})`);
  }
  if (!isNonEmptyString(manifest.version)) errors.push('version is missing');
  if (isNonEmptyString(manifest.version) && manifest.tag !== `v${manifest.version}`) {
    errors.push(`tag ${JSON.stringify(manifest.tag)} does not match v${manifest.version}`);
  }

  const releaseRepository = manifest.releaseRepository ?? null;
  if (releaseRepository !== null && !REPOSITORY.test(releaseRepository)) {
    errors.push(
      `releaseRepository must be "owner/repo" or null (got ${JSON.stringify(releaseRepository)})`,
    );
  }
  const hasAvailable =
    Array.isArray(manifest.artifacts) &&
    manifest.artifacts.some((artifact) => artifact?.status === 'AVAILABLE');
  if (hasAvailable && releaseRepository === null) {
    errors.push('AVAILABLE artifacts require a configured releaseRepository ("owner/repo")');
  }
  if (!hasAvailable && releaseRepository === null) {
    warnings.push(
      'releaseRepository is not configured yet; set it when publishing real GitHub Release assets',
    );
  }

  if (!Array.isArray(manifest.artifacts) || manifest.artifacts.length === 0) {
    errors.push('artifacts must be a non-empty array');
  }

  const artifacts = Array.isArray(manifest.artifacts) ? manifest.artifacts : [];
  for (const artifact of artifacts) {
    if (!artifact || typeof artifact !== 'object') {
      errors.push('artifact must be an object');
      continue;
    }
    const id = `${artifact.platform ?? '?'}/${artifact.architecture ?? '?'}`;
    if (!isNonEmptyString(artifact.platform)) errors.push(`${id}: platform is missing`);
    if (!isNonEmptyString(artifact.architecture)) errors.push(`${id}: architecture is missing`);
    if (artifact.version !== manifest.version) {
      errors.push(
        `${id}: version ${JSON.stringify(artifact.version)} != manifest ${manifest.version}`,
      );
    }
    if (!ARTIFACT_STATUSES.has(artifact.status)) {
      errors.push(`${id}: status must be one of ${[...ARTIFACT_STATUSES].join(', ')}`);
    }

    const hasDownloadUrl = artifact.downloadUrl !== null && artifact.downloadUrl !== undefined;
    const hasReleaseUrl = artifact.releaseUrl !== null && artifact.releaseUrl !== undefined;
    const validFileName = isNonEmptyString(artifact.fileName);
    const assetRepo = validFileName
      ? parseGitHubUrl(artifact.downloadUrl, 'asset', manifest.tag, artifact.fileName)
      : null;
    const tagRepo = parseGitHubUrl(artifact.releaseUrl, 'tag', manifest.tag);

    if (artifact.status === 'AVAILABLE') {
      if (!validFileName) errors.push(`${id}: AVAILABLE requires fileName`);
      else {
        const ext = FILE_EXTENSIONS[artifact.platform];
        if (ext && !ext.test(artifact.fileName)) {
          errors.push(
            `${id}: AVAILABLE fileName must have a valid ${artifact.platform} installer extension`,
          );
        }
      }
      if (!assetRepo || !tagRepo || assetRepo !== tagRepo) {
        errors.push(
          `${id}: AVAILABLE needs a real GitHub Release asset URL ending with fileName and a matching releaseUrl for tag ${manifest.tag}`,
        );
      } else if (releaseRepository !== null && assetRepo !== releaseRepository) {
        errors.push(
          `${id}: Release URLs must belong to the configured distribution repository ${releaseRepository} (got ${assetRepo})`,
        );
      }
      if (!Number.isInteger(artifact.fileSize) || artifact.fileSize <= 0) {
        errors.push(`${id}: AVAILABLE requires a positive integer fileSize`);
      }
      if (!isNonEmptyString(artifact.sha256) || !SHA256.test(artifact.sha256)) {
        errors.push(`${id}: AVAILABLE requires a lowercase 64-hex sha256`);
      }
      if (!SIGNATURE_STATUSES.has(artifact.signatureStatus)) {
        errors.push(
          `${id}: AVAILABLE requires signatureStatus in ${[...SIGNATURE_STATUSES].join(', ')}`,
        );
      }
      if (!NOTARIZATION_STATUSES.has(artifact.notarizationStatus)) {
        errors.push(
          `${id}: AVAILABLE requires notarizationStatus in ${[...NOTARIZATION_STATUSES].join(', ')}`,
        );
      }
      if (artifact.platform === 'linux') {
        const packageExtension = LINUX_PACKAGE_EXTENSIONS[artifact.packageType ?? ''];
        if (!packageExtension) {
          errors.push(`${id}: AVAILABLE linux artifacts require packageType "appimage" or "deb"`);
        } else if (validFileName && !packageExtension.test(artifact.fileName)) {
          errors.push(
            `${id}: linux packageType ${artifact.packageType} requires a fileName with the matching extension`,
          );
        }
      }
      if (
        artifact.platform === 'macos' &&
        artifact.notarizationStatus !== 'notarized' &&
        artifact.signatureStatus !== 'unsigned'
      ) {
        errors.push(`${id}: unsigned macOS artifact must declare signatureStatus "unsigned"`);
      }
      if (
        artifact.platform === 'macos' &&
        artifact.notarizationStatus === 'not_notarized' &&
        artifact.signatureStatus !== 'unsigned'
      ) {
        errors.push(
          `${id}: notarizationStatus "not_notarized" requires signatureStatus "unsigned"`,
        );
      }
    } else {
      if (hasDownloadUrl || hasReleaseUrl) {
        errors.push(`${id}: status ${artifact.status} must keep downloadUrl and releaseUrl null`);
      }
      if (
        artifact.status === 'COMING_SOON' &&
        (isNonEmptyString(artifact.fileName) || isNonEmptyString(artifact.sha256))
      ) {
        warnings.push(
          `${id}: COMING_SOON still lists file metadata — keep it unpublished until built`,
        );
      }
      if (artifact.status === 'BLOCKED' && isNonEmptyString(artifact.sha256)) {
        warnings.push(`${id}: BLOCKED artifact carries a hash; confirm it is intentional`);
      }
    }

    if (
      artifact.sha256 !== null &&
      artifact.sha256 !== undefined &&
      (!isNonEmptyString(artifact.sha256) || !SHA256.test(artifact.sha256))
    ) {
      errors.push(`${id}: sha256 must be a lowercase 64-hex digest or null`);
    }
    if (
      artifact.fileSize !== null &&
      artifact.fileSize !== undefined &&
      (!Number.isInteger(artifact.fileSize) || artifact.fileSize <= 0)
    ) {
      errors.push(`${id}: fileSize must be a positive integer or null`);
    }

    summary.push({
      platform: artifact.platform,
      architecture: artifact.architecture,
      status: artifact.status,
      downloadUrl: artifact.downloadUrl ?? null,
      releaseUrl: artifact.releaseUrl ?? null,
      fileName: artifact.fileName ?? null,
      fileSize: artifact.fileSize ?? null,
    });
  }

  const platforms = new Set(artifacts.map((artifact) => artifact?.platform));
  for (const required of ['windows', 'macos']) {
    if (!platforms.has(required)) warnings.push(`no ${required} artifact listed`);
  }

  return {
    result: errors.length === 0 ? 'valid' : 'invalid',
    errors,
    warnings,
    summary,
  };
}
