/**
 * Pure download gate shared by the site and the unit tests.
 *
 * A download link is rendered only when the manifest marks the artifact as
 * `AVAILABLE` AND every verified field is present and well-formed. Configuring
 * a URL in the manifest never makes an artifact downloadable by itself.
 */

export const ARTIFACT_STATUSES = [
  'AVAILABLE',
  'BUILD_COMPLETE_PENDING_RELEASE',
  'COMING_SOON',
  'UNSUPPORTED',
  'BLOCKED',
] as const;

export type ArtifactStatus = (typeof ARTIFACT_STATUSES)[number];

export type ReleaseArtifact = {
  platform: string;
  architecture: string;
  version: string;
  status: ArtifactStatus;
  /** Installer package type (`exe`, `dmg`, `appimage`, `deb`); distinguishes Linux packages. */
  packageType?: string | null;
  fileName: string | null;
  fileSize: number | null;
  sha256: string | null;
  signatureStatus: string;
  notarizationStatus: string;
  /** Internal-only build metadata; never shipped to the public client bundle. */
  installVerification?: string;
  downloadUrl: string | null;
  releaseUrl: string | null;
  workflowUrl?: string | null;
};

export type ReleaseManifest = {
  schemaVersion: number;
  product: string;
  version: string;
  tag: string;
  /** Internal-only build metadata; never shipped to the public client bundle. */
  channel?: string;
  releaseDate?: string;
  gitCommit?: string;
  generatedAt?: string;
  workflowUrl?: string | null;
  /** Single owner/repo that distributes Crane installers, once confirmed. */
  releaseRepository: string | null;
  artifacts: ReleaseArtifact[];
};

const SHA256_HEX = /^[a-f0-9]{64}$/u;
const REPOSITORY = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/u;
const INSTALLER_EXTENSIONS: Record<string, RegExp> = {
  windows: /\.(?:exe|msi)$/iu,
  macos: /\.dmg$/iu,
  linux: /\.(?:AppImage|deb)$/iu,
};
const LINUX_PACKAGE_EXTENSIONS: Record<string, RegExp> = {
  appimage: /\.appimage$/iu,
  deb: /\.deb$/iu,
};
const KNOWN_SIGNATURE_STATUSES = new Set(['signed', 'unsigned']);
// `not_notarized` is an explicit declaration (used by the unsigned macOS 0.1.0
// DMG): the Download page must show the Gatekeeper notice for it.
const KNOWN_NOTARIZATION_STATUSES = new Set(['notarized', 'not_notarized', 'not_applicable']);

function parseGitHubReleaseUrl(
  raw: unknown,
  kind: 'asset' | 'tag',
  tag: string,
  fileName?: string,
): string | null {
  if (typeof raw !== 'string' || !raw || !tag) return null;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' || url.hostname !== 'github.com') return null;
  const parts = url.pathname.split('/').filter(Boolean);
  if (parts.length < 5 || parts[2] !== 'releases' || !REPOSITORY.test(`${parts[0]}/${parts[1]}`)) {
    return null;
  }
  if (kind === 'tag') {
    if (parts.length !== 5 || parts[3] !== 'tag' || parts[4] !== tag) return null;
  } else if (
    parts.length !== 6 ||
    parts[3] !== 'download' ||
    parts[4] !== tag ||
    !fileName ||
    parts[5] !== fileName
  ) {
    return null;
  }
  return `${parts[0]}/${parts[1]}`;
}

/**
 * Require a real GitHub Release asset URL and its matching Release page URL,
 * both for the same repository and tag. `repository`, when configured in the
 * manifest, pins the exact distribution repository.
 */
export function isValidGitHubReleaseUrls(
  downloadUrl: unknown,
  releaseUrl: unknown,
  tag: string,
  fileName: string,
  repository?: string | null,
): boolean {
  if (repository !== undefined && repository !== null && !REPOSITORY.test(repository)) return false;
  const assetRepo = parseGitHubReleaseUrl(downloadUrl, 'asset', tag, fileName);
  const tagRepo = parseGitHubReleaseUrl(releaseUrl, 'tag', tag);
  if (!assetRepo || !tagRepo || assetRepo !== tagRepo) return false;
  return !repository || assetRepo === repository;
}

export function isPubliclyDownloadable(
  artifact: ReleaseArtifact | undefined,
  context: { tag: string; releaseRepository?: string | null } = { tag: '' },
): artifact is ReleaseArtifact {
  if (!artifact || artifact.status !== 'AVAILABLE') return false;
  const { downloadUrl, releaseUrl, fileName, fileSize, sha256 } = artifact;
  if (!fileName || typeof fileSize !== 'number' || !Number.isInteger(fileSize) || fileSize <= 0) {
    return false;
  }
  const extension = INSTALLER_EXTENSIONS[artifact.platform];
  if (extension && !extension.test(fileName)) return false;
  if (!sha256 || !SHA256_HEX.test(sha256)) return false;
  if (artifact.platform === 'linux') {
    const packageExtension = LINUX_PACKAGE_EXTENSIONS[artifact.packageType ?? ''];
    if (!packageExtension || !packageExtension.test(fileName)) return false;
  }
  if (!KNOWN_SIGNATURE_STATUSES.has(artifact.signatureStatus)) return false;
  if (!KNOWN_NOTARIZATION_STATUSES.has(artifact.notarizationStatus)) return false;
  if (artifact.notarizationStatus === 'not_notarized' && artifact.signatureStatus !== 'unsigned') {
    return false;
  }
  if (
    artifact.platform === 'macos' &&
    artifact.notarizationStatus !== 'notarized' &&
    artifact.signatureStatus !== 'unsigned'
  ) {
    return false;
  }
  // Runtime gate requires a pinned distribution repository, matching the static
  // verifier: an unpinned URL can never open a download entry.
  if (!context.tag || !context.releaseRepository || !REPOSITORY.test(context.releaseRepository)) {
    return false;
  }
  return isValidGitHubReleaseUrls(
    downloadUrl,
    releaseUrl,
    context.tag,
    fileName,
    context.releaseRepository,
  );
}
